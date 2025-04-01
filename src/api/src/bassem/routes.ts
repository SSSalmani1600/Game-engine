import { Router } from "express";

export const router: Router = Router();

router.get("/", (_, res) => {
    res.send("welcome to keypad api");
});
