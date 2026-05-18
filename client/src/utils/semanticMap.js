export function getSemanticRole(node) {
  const content = node.data?.content?.toLowerCase() || "";
  const name = node.name?.toLowerCase() || "";

  if (name.includes("product")) {
    return "product-image";
  }

  if (content.includes("luxury")) {
    return "headline";
  }

  if (content.includes("limited")) {
    return "offer-text";
  }

  if (content.includes("%")) {
    return "discount-badge";
  }

  if (name.includes("background")) {
    return "background";
  }

  return "unknown";
}