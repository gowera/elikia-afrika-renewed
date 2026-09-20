const allowedTags = new Set([
  "A", "B", "BLOCKQUOTE", "BR", "CODE", "EM", "H2", "H3", "H4", "HR", "I", "LI", "OL", "P", "PRE", "STRONG", "UL",
]);
const allowedAttributes = new Set(["href", "target", "rel"]);

function isSafeUrl(value: string): boolean {
  if ((value.startsWith("/") && !value.startsWith("//")) || value.startsWith("#")) return true;
  try {
    return ["http:", "https:", "mailto:"].includes(new URL(value).protocol);
  } catch {
    return false;
  }
}

export function sanitizeHtml(html: string): string {
  if (typeof DOMParser === "undefined") {
    return html.replace(/<[^>]*>/g, "");
  }

  const document = new DOMParser().parseFromString(html, "text/html");
  for (const element of Array.from(document.body.querySelectorAll("*"))) {
    if (!allowedTags.has(element.tagName)) {
      element.replaceWith(...Array.from(element.childNodes));
      continue;
    }

    for (const attribute of Array.from(element.attributes)) {
      if (!allowedAttributes.has(attribute.name) || (attribute.name === "href" && !isSafeUrl(attribute.value))) {
        element.removeAttribute(attribute.name);
      }
    }

    if (element.tagName === "A" && element.getAttribute("target") === "_blank") {
      element.setAttribute("rel", "noopener noreferrer");
    }
  }
  return document.body.innerHTML;
}