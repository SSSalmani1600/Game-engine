import { Request, Response } from "express";

export class NpcController {
    public CheckCode(req: Request, res: Response): void {
        const code: string = req.params.code;

        if (code === "studykamer1") {
            res.json ({
                correct: true,
                message: "test",
            });
        }
        else {
            res.json ({
                correct: false,
                message: "Incorrect code. Try again!",
            });
        }
    }
}
