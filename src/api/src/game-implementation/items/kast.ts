import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { Examine } from "../../game-base/actions/ExamineAction";
import { Item } from "../../game-base/gameObjects/Item";

export class Kast extends Item implements Examine {
    public static readonly Alias: string = "Kast";

    public constructor() {
        super(Kast.Alias);
    }

    public name(): string {
        return "Kast";
    }

    public examine(): ActionResult | undefined {
        return new TextActionResult(["Papiertje met Hint: Het onvermijdelijke gevolg van misleiding en verkeerde keuzes. "]);
    }
}
