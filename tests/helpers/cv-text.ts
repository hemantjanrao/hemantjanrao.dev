import { readFile } from 'node:fs/promises';
import { getDocument } from 'pdfjs-dist/legacy/build/pdf.mjs';

/** Extracts the CV's text and normalises whitespace so claims can be matched across line breaks. */
export async function readCvText(path = 'dist/Hemant_Janrao_CV.pdf'): Promise<string> {
  const pdf = await getDocument({ data: new Uint8Array(await readFile(path)) }).promise;
  const pages: string[] = [];
  for (let i = 1; i <= pdf.numPages; i++) {
    const content = await (await pdf.getPage(i)).getTextContent();
    pages.push(content.items.map((item) => ('str' in item ? item.str : '')).join(' '));
  }
  return normalise(pages.join(' '));
}

/** Returns every link annotation URL in the CV (what a reader actually lands on when clicking). */
export async function readCvLinks(path = 'dist/Hemant_Janrao_CV.pdf'): Promise<string[]> {
  const pdf = await getDocument({ data: new Uint8Array(await readFile(path)) }).promise;
  const urls: string[] = [];
  for (let i = 1; i <= pdf.numPages; i++) {
    for (const annot of await (await pdf.getPage(i)).getAnnotations()) if (annot.url) urls.push(annot.url);
  }
  return urls;
}

/** Collapses whitespace and unifies typographic characters (→, −, ’, ~) that differ between HTML and PDF. */
export function normalise(text: string): string {
  return text
    .replace(/[​ ]/g, ' ')
    .replace(/[’‘]/g, "'")
    .replace(/[−–]/g, '-')
    .replace(/\s+/g, ' ')
    .trim();
}
