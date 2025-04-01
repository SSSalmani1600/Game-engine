import { Request, Response } from "express";

export class KeypadController {
    public checkCode(req: Request, res: Response): void {
        const code: string = req.params.code;

        if (code === "1234") {
            res.json({
                correct: true,
            });
        }
        else {
            res.json({
                correct: false,
            });
        };
    }
}
