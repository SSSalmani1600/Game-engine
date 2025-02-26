import { text } from "stream/consumers";
import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { Character } from "../../game-base/gameObjects/Character";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { TalkActionResult } from "../../game-base/actionResults/TalkActionResult";
import { TalkChoice } from "../../game-base/actions/TalkAction";

export class MysteriousMan extends Character {
    public static readonly Alias: string = "MysteriousMan";

    public constructor() {
        super(MysteriousMan.Alias);
    }

    public name(): string {
        return "MysteriousMan";
    }

    public talk(_choiceId?: number): ActionResult | undefined {
        return new TalkActionResult(
            this,
            [
                "",
            ],
            [
                new TalkChoice(1, "Wie ben je?"),
            ]
        );
    }
}
