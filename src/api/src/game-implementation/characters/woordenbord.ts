import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { Examine } from "../../game-base/actions/ExamineAction";
import { TalkActionResult } from "../../game-base/actionResults/TalkActionResult";
import { TalkChoice } from "../../game-base/actions/TalkAction";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { Character } from "../../game-base/gameObjects/Character";

export class WoordBord extends Character implements Examine {
    public static readonly Alias: string = "bord";

    public constructor() {
        super(WoordBord.Alias);
    }

    public name(): string {
        return "bord";
    }

    public examine(): ActionResult | undefined {
        return new TextActionResult(["bord is leeg"]);
    }

    public talk(_choiceId?: number): ActionResult | undefined {
        return new TalkActionResult(
            this,
            [
                "see",
            ],
            [new TalkChoice(1, "1"), new TalkChoice(2, "2")]
        );
    }
}
