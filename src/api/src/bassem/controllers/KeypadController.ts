import { Request, Response } from "express";
import { RekensomRoom } from "../../game-implementation/rooms/RekensomRoom8";

export class KeypadController {
    public checkCode(req: Request, res: Response): void {
        const code: string = req.params.code;
        const room: RekensomRoom = new RekensomRoom();

        if (room.solvePuzzle(code)) {
            res.json({ correct: true });
        }
        else {
            res.json({ correct: false });
        }
    }
}
