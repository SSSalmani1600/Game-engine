import { Router } from "express";
import { NpcController } from "./controllers/NpcController";

// Create a router
export const router: Router = Router();

router.get("/", (_, res) => {
    res.send("test API!");
});

const npcController: NpcController = new NpcController();

router.get("/check-code/:code", (req, res) => npcController.CheckCode(req, res));
