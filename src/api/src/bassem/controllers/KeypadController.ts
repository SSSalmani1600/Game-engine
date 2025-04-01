import { Request, Response } from "express";

export class KeypadController {
    public checkCode(req: Request, res: Response): void {
        const code: string = req.params.code;

        res.json({
            code: code,
        });
    }
}
