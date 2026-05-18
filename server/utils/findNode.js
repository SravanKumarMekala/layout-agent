export function findNodeByRole(layout, target) {
  const nodes = Object.values(layout.nodes);

  // HEADLINE
  if (target === "headline") {
    return nodes.find(
      (node) =>
        node.type === "text" &&
        node.data?.content?.includes("Luxury")
    );
  }

  // PRODUCT
  if (target === "product") {
    return nodes.find((node) =>
      node.name?.includes("Product")
    );
  }

  // OFFER
  if (target === "offer") {
    return nodes.find(
      (node) =>
        node.data?.content?.includes("Limited")
    );
  }

  return null;
}