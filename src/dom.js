import { parseInline } from "./parse-content.js";

export const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
export const byId = (id) => document.getElementById(id);

// Create an element. Strings in children become text, and empty children are skipped.
export function el(tag, props = {}, ...children) {
  const node = document.createElement(tag);
  for (const [name, value] of Object.entries(props)) {
    if (name in node) node[name] = value;
    else node.setAttribute(name, value);
  }
  node.append(...children.flat().filter(Boolean));
  return node;
}

export function createLink({ text, url }) {
  const link = el("a", { href: url }, text);
  if (/^https?:/.test(url)) {
    link.target = "_blank";
    link.rel = "noopener";
  }
  return link;
}

export function renderInline(text) {
  return parseInline(text).map((part) => (part.url ? createLink(part) : part.text));
}

export function createLinkList(links) {
  return el("div", { className: "link-list" }, links.map(createLink));
}

// Create a work image. A deferred image loads when its row opens for the first time.
export function createImage(image, { sizes, deferred = false }) {
  const file = (width) => `assets/images/work/${image.name}-${width}.webp`;
  const src = file(image.width);
  const srcset = `${file(480)} 480w, ${src} ${image.width}w`;
  const node = el("img", {
    loading: "lazy",
    alt: "",
    width: image.width,
    height: image.height,
    sizes,
  });
  // Set srcset before src, so the browser does not request the large file first.
  if (deferred) Object.assign(node.dataset, { srcset, src });
  else Object.assign(node, { srcset, src });
  return node;
}

// Fill a container with buttons. One button is pressed at a time.
export function createToggleButtons(container, options, onSelect) {
  container.replaceChildren(
    ...options.map(({ id, label }) => {
      const button = el("button", { type: "button" }, label);
      button.dataset.id = id;
      button.addEventListener("click", () => onSelect(id));
      return button;
    }),
  );
}

export function setPressed(container, id) {
  for (const button of container.children)
    button.setAttribute("aria-pressed", String(button.dataset.id === id));
}
