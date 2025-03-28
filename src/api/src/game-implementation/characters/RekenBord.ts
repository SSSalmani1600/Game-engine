import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { Character } from "../../game-base/gameObjects/Character";
import { TalkActionResult } from "../../game-base/actionResults/TalkActionResult";
import { TalkChoice } from "../../game-base/actions/TalkAction";
import { gameService } from "../../global";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";

export class Rekenbord extends Character {
    public static readonly Alias: string = "Rekenbord";

    public constructor() {
        super(Rekenbord.Alias);
    }

    public name(): string {
        return "Reken Bord";
    }

    public talk(choiceId?: number): ActionResult | undefined {
        if (!choiceId || choiceId === 1) {
            return new TalkActionResult(
                this,
                ["Wat is 7 × 6?"],
                [
                    new TalkChoice(2, "42"),
                    new TalkChoice(3, "36"),
                    new TalkChoice(4, "48"),
                    new TalkChoice(5, "40"),
                ]
            );
        }

        if (choiceId === 2) {
            gameService.getPlayerSession().RekensomSolved = true;
            return new TextActionResult([
                "Dat klopt! Goed gedaan!",
            ]);
        }

        if (choiceId === 3 || choiceId === 4 || choiceId === 5) {
            return new TalkActionResult(
                this,
                ["Helaas, dat is niet correct. Probeer het opnieuw."],
                [
                    new TalkChoice(1, "Opnieuw proberen."),
                ]
            );
        }

        return undefined;
    }
}
