import { Router } from "express";
import { CalculatorController } from "../bassem/controllers/CalculatorController";

export const router: Router = Router();

router.get("/", (_, res) => {
    res.send("Welcome to Calculator API");
});

const calculatorController: CalculatorController = new CalculatorController();
router.get("/calculate-som/:som", (req, res) => calculatorController.calculateSom(req, res));
