import { Router } from "express";
import { InventoryController } from "./controllers/inventoryController";
// Create a router
export const router: Router = Router();

// Setup endpoints
router.get("/", (_, res) => {
    res.send("Welcome to the inventory API!");
});

// Forward endpoints to other routers
const inventoryController: InventoryController = new InventoryController();
router.get("/get-inventory", (req, res) => inventoryController.GetInventory(req, res));
