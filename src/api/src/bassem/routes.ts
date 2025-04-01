import { Router } from "express";
import { KeypadController } from "./controllers/Keypadcontroller";

export const router: Router = Router();

router.get("/", (_, res) => {
    res.send("welcome to keypad api");
});

const keypadController: KeypadController = new KeypadController();
router.get("/check-number", (req, res) => keypadController.handleCheckNumber(req, res));
