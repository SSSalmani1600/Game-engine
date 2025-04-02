import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { Examine } from "../../game-base/actions/ExamineAction";
import { Item } from "../../game-base/gameObjects/Item";
import { gameService } from "../../global";
import { PlayerSession } from "../types";

export class TvRemote extends Item implements Examine {
    public static readonly Alias: string = "tvremote";

    public constructor() {
        super(TvRemote.Alias);
    }

    public name(): string {
        return "tvremote";
    }

    public examine(): ActionResult | undefined {
        const playerSession: PlayerSession = gameService.getPlayerSession();
        playerSession.viewedWall = true;
        return new TextActionResult([
            "Je pakt de afstandsbediening op, en daarop staat de code studiekamer.",
        ]);
    }
}
