import { Router } from "express";
import { KeypadController } from "./controllers/CalculatorController";

export const router: Router = Router();

router.get("/", (_, res) => {
    res.send("welcome to keypad api");
});

// const keypadController: KeypadController = new KeypadController();
// router.get("/check-code/:code", (req, res) => keypadController.checkCode(req, res));
