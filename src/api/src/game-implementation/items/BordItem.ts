import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { Item } from "../../game-base/gameObjects/Item";
import { Examine } from "../../game-base/actions/ExamineAction";
import { gameService } from "../../global";
import { SwitchPageActionResult } from "../actionResults/SwitchPageActionResult";
import { Open } from "../actions/OpenAction";

export class BordItem extends Item implements Examine, Open {
    public static readonly Alias: string = "BordItem";

    public constructor() {
        super(BordItem.Alias);
    }

    public name(): string {
        return "Bord";
    }

    public open(): ActionResult | undefined {
        return new SwitchPageActionResult("game-keypad");
    }

    public examine(): ActionResult | undefined {
        gameService.getPlayerSession().knowsAboutBoard = true;
        return new TextActionResult([
            `
            Een groot bord met een rekensom erop.
            Wat is 203 + 234?
            `,
        ]);
    }
}
