import { Character } from "../../game-base/gameObjects/Character";
import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { TalkActionResult } from "../../game-base/actionResults/TalkActionResult";
import { TalkChoice } from "../../game-base/actions/TalkAction";
import { gameService } from "../../global";

export class RenCharacter extends Character {
    public static readonly Alias: string = "ren";

    public constructor() {
        super(RenCharacter.Alias);
    }

    public name(): string {
        return "Ren";
    }

    public talk(_choiceId?: number): ActionResult | undefined {
        if (_choiceId === 1) {
            return new TalkActionResult(
                this,
                [
                    " dat is een flashback kamer",
                ],
                [
                    new TalkChoice(3, "Wat is er in deze kamer?"),
                    new TalkChoice(4, "Ik wil weg."),
                ]
            );
        }
        else if (_choiceId === 2 || _choiceId === 4) {
            return new TextActionResult(["je loopt weg"]);
        }
        else if (_choiceId === 1 || _choiceId === 3) {
            gameService.getPlayerSession().knowsAboutTV = true;
            return new TextActionResult(["flashback van je eige leven kijk naar tv om te zien wat er gebeurt"]);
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
