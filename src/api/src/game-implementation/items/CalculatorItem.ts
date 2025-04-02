import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { Item } from "../../game-base/gameObjects/Item";
import { Examine } from "../../game-base/actions/ExamineAction";
import { Open } from "../actions/OpenAction";
import { SwitchPageActionResult } from "../actionResults/SwitchPageActionResult";

export class CalculatorItem extends Item implements Examine, Open {
    public static readonly Alias: string = "CalculatorItem";

    public constructor() {
        super(CalculatorItem.Alias);
    }

    public name(): string {
        return "Rekenmachine";
    }

    public open(): ActionResult | undefined {
        return new SwitchPageActionResult("calculator");
    }

    public examine(): ActionResult | undefined {
        return new TextActionResult([
            "Rekenmachine. handige tool om te hebben.",
            "Je kunt het gebruiken om de sommen op te lossen.",
        ]);
    }
}
