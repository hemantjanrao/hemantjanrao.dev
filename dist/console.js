// Coverage explorer: one toggle button per test layer, exactly one panel visible.
const controls = [...document.querySelectorAll(".layer-controls [data-layer]")];

for (const control of controls) {
  control.addEventListener("click", () => {
    for (const item of controls) {
      const selected = item === control;
      item.setAttribute("aria-pressed", String(selected));
      document.getElementById(item.getAttribute("aria-controls")).hidden = !selected;
    }
  });
}
