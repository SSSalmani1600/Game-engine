import { Request, Response } from "express";
import { PlayerSession } from "../../types";
import { gameService } from "../../../global";

export class InventoryController {
    public GetInventory(_: Request, res: Response): void {
        const PlayerSession: PlayerSession | undefined = gameService.getPlayerSession() as PlayerSession | undefined;

        if (!PlayerSession) {
            res.status(404).json({ error: "Player session not found" });
            return;
        }

        res.json({ inventory: PlayerSession.inventory });
    }
}
