import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { Examine } from "../../game-base/actions/ExamineAction";
import { Item } from "../../game-base/gameObjects/Item";
import { gameService } from "../../global";
import { PlayerSession } from "../types";

export class Muur extends Item implements Examine {
    public static readonly Alias: string = "Muur";

    public constructor() {
        super(Muur.Alias);
    }

    public name(): string {
        return "muur";
    }

    public examine(): ActionResult | undefined {
        const playerSession: PlayerSession = gameService.getPlayerSession();
        playerSession.viewedWall = true;
        return new TextActionResult(["Hier komt een hint te staan"]); // De letters lichten zwak op: "Verlies. Verleiding. Vertrouwen."//
    }
}
