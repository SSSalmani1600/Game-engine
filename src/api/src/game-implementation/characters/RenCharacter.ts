import { Character } from "../../game-base/gameObjects/Character";
import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { TalkActionResult } from "../../game-base/actionResults/TalkActionResult";
import { TalkChoice } from "../../game-base/actions/TalkAction";
import { gameService } from "../../global";
import { Examine } from "../../game-base/actions/ExamineAction";

export class RenCharacter extends Character implements Examine {
    public static readonly Alias: string = "Ren";

    public constructor() {
        super(RenCharacter.Alias);
    }

    public name(): string {
        return "Ren";
    }

    public examine(): ActionResult | undefined {
        return new TextActionResult([
            "Er staat een man staat achter je en achter him staat een tv.",
        ]);
    }

    public talk(_choiceId?: number): ActionResult | undefined {
        if (_choiceId === 1) {
            return new TalkActionResult(
                this,
                [
                    " Dat is een flashback kamer",
                ],
                [
                    new TalkChoice(3, "Wat is er in deze kamer?"),
                ]
            );
        }
        else if (_choiceId === 2 || _choiceId === 4) {
            return new TextActionResult(["je loopt weg"]);
        }
        else if (_choiceId === 1 || _choiceId === 3) {
            gameService.getPlayerSession().knowsAboutTV = true;
            return new TextActionResult(["In deze kamer staat een tv, die na het gesprek aan zal gaan, zodat je je leven kunt zien"]);
        }
        else {
            return new TalkActionResult(
                this,
                [
                    "Hello!",
                ],
                [
                    new TalkChoice(1, "kunt u mij verterllen wat deze kamer is?"),
                    new TalkChoice(2, "ga weg ."),
                ]
            );
        }
    }
}
