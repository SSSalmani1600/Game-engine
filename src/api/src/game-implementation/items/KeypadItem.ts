import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { Item } from "../../game-base/gameObjects/Item";
import { Examine } from "../../game-base/actions/ExamineAction";
// import { gameService } from "../../global";
import { Open } from "../actions/OpenAction";
// import { PlayerSession } from "../types";
import { SwitchPageActionResult } from "../actionResults/SwitchPageActionResult";

export class KeypadItem extends Item implements Examine, Open {
    public static readonly Alias: string = "KeypadItem";

    public constructor() {
        super(KeypadItem.Alias);
    }

    public name(): string {
        return "Keypad";
    }

    public open(): ActionResult | undefined {
        return new SwitchPageActionResult("keypad");
    }

    public examine(): ActionResult | undefined {
        return new TextActionResult([
            "Open de keypad om de code in te voeren.",
        ]);
    }
}
