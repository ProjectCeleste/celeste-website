export function smoothScrollTo(selector: string) {
  document.querySelector(selector)?.scrollIntoView({ behavior: "smooth" })
}
