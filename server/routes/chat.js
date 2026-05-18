import express from "express";

import {
    moveNode,
    resizeText,
    resizeArtboard,
} from "../services/layoutTransforms.js";

import { findNodeByRole } from "../utils/findNode.js";

const router = express.Router();

router.post("/", async (req, res) => {
    try {
        const { message, layout } = req.body;

        const lower = message.toLowerCase();

        let action = {};

        // MOVE HEADLINE
        if (
            lower.includes("headline") &&
            lower.includes("top")
        ) {
            action = {
                action: "move",
                target: "headline",
                position: "top",
            };
        }

        // SMALLER HEADLINE
        else if (
            lower.includes("headline") &&
            lower.includes("smaller")
        ) {
            action = {
                action: "resize",
                target: "headline",
                scale: 0.8,
            };
        }

        // BIGGER HEADLINE
        else if (
            lower.includes("headline") &&
            lower.includes("bigger")
        ) {
            action = {
                action: "resize",
                target: "headline",
                scale: 1.2,
            };
        }

        // MOVE PRODUCT CENTER
        else if (
            lower.includes("product") &&
            lower.includes("center")
        ) {
            action = {
                action: "move",
                target: "product",
                position: "center",
            };
        }

        else if (
            lower.includes("9:16")
        ) {
            action = {
                action: "resize-artboard",
                width: 1080,
                height: 1920,
            };
        }

        else {
            action = {
                action: "unknown",
            };
        }

        let targetNode = null;

        if (action.target) {
            targetNode = findNodeByRole(
                layout,
                action.target
            );
        }

        let updatedLayout = layout;

        if (
            action.target &&
            !targetNode
        ) {
            return res.status(400).json({
                error: "Target node not found",
            });
        }

        // MOVE
        if (action.action === "move") {
            updatedLayout = moveNode(
                layout,
                targetNode.id,
                action.position
            );
        }

        // RESIZE
        if (action.action === "resize") {
            updatedLayout = resizeText(
                layout,
                targetNode.id,
                action.scale
            );
        }

        res.json({
            updatedLayout,
            explanation: `Done: ${action.action} ${action.target}`,
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            error: "AI failed",
        });
    }
});

export default router;