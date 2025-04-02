import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { Item } from "../../game-base/gameObjects/Item";
import { Examine } from "../../game-base/actions/ExamineAction";
import { gameService } from "../../global";
import { Open } from "../actions/OpenAction";
import { PlayerSession } from "../types";

export class BordItem extends Item implements Examine, Open {
    public static readonly Alias: string = "BordItem";

    public constructor() {
        super(BordItem.Alias);
    }

    public name(): string {
        return "Bord";
    }

    public open(): ActionResult | undefined {
        return undefined;
    }

    public examine(): ActionResult | undefined {
        const playerSession: PlayerSession = gameService.getPlayerSession();
        if (playerSession.RekensomSolved) {
            return new TextActionResult([
                "Dat klopt! Goed gedaan!",
                "De deur naar de volgende kamer is nu open.",
            ]);
        }
        return new TextActionResult([
            "Een groot bord met een rekensom erop.",
            "Wat is 7 × 6?",
        ]);
    }
}
