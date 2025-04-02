import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { Character } from "../../game-base/gameObjects/Character";
import { TalkActionResult } from "../../game-base/actionResults/TalkActionResult";
import { TalkChoice } from "../../game-base/actions/TalkAction";
import { gameService } from "../../global";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { Examine } from "../../game-base/actions/ExamineAction";

export class Rekenbord extends Character implements Examine {
    public static readonly Alias: string = "Rekenbord";

    public constructor() {
        super(Rekenbord.Alias);
    }

    public examine(): ActionResult | undefined {
        return new TextActionResult([
            "Het rekenbord ziet eruit als een oud schoolbord, met krijt en een spons erbij.",
            "Er staan enkele wiskundige sommen op geschreven.",
        ]);
    }

    public name(): string {
        return "Reken Bord";
    }

    public talk(choiceId?: number): ActionResult | undefined {
        // Vraag 1
        if (!choiceId || choiceId === 1) {
            return new TalkActionResult(
                this,
                ["Wat is 234 + 392?"],
                [
                    new TalkChoice(3, "620"),
                    new TalkChoice(2, "626"), // Correct antwoord
                    new TalkChoice(5, "610"),
                    new TalkChoice(4, "630"),
                ]
            );
        }

        if (choiceId === 2) {
            return new TalkActionResult(
                this,
                ["Dat klopt! Goed gedaan!"],
                [new TalkChoice(6, "Volgende vraag.")]
            );
        }

        if ([3, 4, 5].includes(choiceId)) {
            return new TalkActionResult(
                this,
                ["Helaas, dat is niet correct. Probeer het opnieuw."],
                [new TalkChoice(1, "Opnieuw proberen.")]
            );
        }

        // Vraag 2
        if (choiceId === 6) {
            return new TalkActionResult(
                this,
                ["Wat is 9 × 54?"],
                [
                    new TalkChoice(10, "480"),
                    new TalkChoice(8, "450"),
                    new TalkChoice(7, "486"), // Correct antwoord
                    new TalkChoice(9, "500"),
                ]
            );
        }

        if (choiceId === 7) {
            return new TalkActionResult(
                this,
                ["Dat klopt! Goed gedaan!"],
                [new TalkChoice(11, "Volgende vraag.")]
            );
        }

        if ([8, 9, 10].includes(choiceId)) {
            return new TalkActionResult(
                this,
                ["Helaas, dat is niet correct. Probeer het opnieuw."],
                [new TalkChoice(6, "Opnieuw proberen.")]
            );
        }

        // Vraag 3
        if (choiceId === 11) {
            return new TalkActionResult(
                this,
                ["Wat is 231 ÷ 7?"],
                [
                    new TalkChoice(14, "34"),
                    new TalkChoice(12, "33"), // Correct antwoord
                    new TalkChoice(15, "31"),
                    new TalkChoice(13, "32"),
                ]
            );
        }

        if (choiceId === 12) {
            gameService.getPlayerSession().RekensomSolved = true;
            return new TextActionResult([
                "Dat klopt! Goed gedaan!",
                "Je kan nu naar de volgende kamer.",
            ]);
        }

        if ([13, 14, 15].includes(choiceId)) {
            return new TalkActionResult(
                this,
                ["Helaas, dat is niet correct. Probeer het opnieuw."],
                [new TalkChoice(11, "Opnieuw proberen.")]
            );
        }

        return undefined;
    }
}
