import { Router } from "express";
// import { CalculatorController } from "./controllers/CalculatorController";

export const router: Router = Router();

router.get("/", (_, res) => {
    res.send("welcome to Calculator api");
});

// const CalculatorController: CalculatorController = new CalculatorController();
// router.get("/check-code/:code", (req, res) => CalculatorController.checkCode(req, res));
