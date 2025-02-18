import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TalkActionResult } from "../../game-base/actionResults/TalkActionResult";
import { TalkChoice } from "../../game-base/actions/TalkAction";
import { Character } from "../../game-base/gameObjects/Character";

export class ShadowmanCharacter extends Character {
    public static readonly Alias: string = "Shadowman";

    public constructor() {
        super(ShadowmanCharacter.Alias);
    }

    public name(): string {
        return "Shadowman";
    }

    public talk(_choiceId?: number): ActionResult | undefined {
        return new TalkActionResult(
            this, 
            [
                "Shadowman staat voor je met een contract"
            ],
            [
                new TalkChoice(1, "Wie ben jij?"),
                new TalkChoice(2, "Wat heb je in je handen?")
            ]
        );
    }
}
