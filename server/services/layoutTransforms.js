export function moveNode(layout, nodeId, position) {
    const updated = structuredClone(layout);

    const rootId = updated.rootNodes[0];
    const artboard = updated.nodes[rootId];

    const node = updated.nodes[nodeId];

    if (!node) return updated;

    // TOP
    if (position === "top") {
        node.ny = 0.05;
    }

    // CENTER
    if (position === "center") {
        node.ny = 0.4;
    }

    // BOTTOM
    if (position === "bottom") {
        node.ny = 0.8;
    }

    if (action.action === "resize-artboard") {
        updatedLayout = resizeArtboard(
            layout,
            action.width,
            action.height
        );
    }

    node.y = node.ny * artboard.height;

    return updated;
}

export function resizeText(layout, nodeId, scale) {
    const updated = structuredClone(layout);

    const node = updated.nodes[nodeId];

    if (!node) return updated;

    if (node.style?.visual?.fontSize) {
        node.style.visual.fontSize *= scale;
    }

    return updated;
}

export function resizeArtboard(
    layout,
    newWidth,
    newHeight
) {
    const updated = structuredClone(layout);

    const rootId = updated.rootNodes[0];

    const artboard = updated.nodes[rootId];

    artboard.width = newWidth;
    artboard.height = newHeight;

    artboard.children.forEach((childId) => {
        const node = updated.nodes[childId];

        node.x = node.nx * newWidth;
        node.y = node.ny * newHeight;

        node.width = node.nw * newWidth;
        node.height = node.nh * newHeight;
    });

    return updated;
}