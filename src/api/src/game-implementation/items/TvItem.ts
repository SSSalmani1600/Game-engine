import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { Examine } from "../../game-base/actions/ExamineAction";
import { Item } from "../../game-base/gameObjects/Item";
import { gameService } from "../../global";

export class TVItem extends Item implements Examine {
    public static readonly Alias: string = "tv";

    public constructor() {
        super(TVItem.Alias);
    }

    public nextRoom(): ActionResult | undefined {
        throw new Error("Method not implemented.");
    }

    public name(): string {
        return "tv";
    }

    public examine(): ActionResult | undefined {
        if (gameService.getPlayerSession().doorOpen) {
            return new TextActionResult([("tv is aan")]);
        }
        else {
            return new TextActionResult([("De tv is uit je moet met ren praten om de tv aan te zetten.")]);
        }
    }
}
