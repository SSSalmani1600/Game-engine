import { Request, Response } from "express";

export class KeypadController {
    public handleCheckNumber(_: Request, res: Response): void {
        res.json({
            hello: "world",
        });
    }
}
