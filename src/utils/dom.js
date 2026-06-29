export function qs(selector, root = document) {
  return root.querySelector(selector);
}

export function setPressedState(element) {
  element.classList.add("is-pressed");
  window.setTimeout(() => element.classList.remove("is-pressed"), 180);
}

