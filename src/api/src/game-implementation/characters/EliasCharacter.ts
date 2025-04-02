import { Character } from "../../game-base/gameObjects/Character";
import { TalkActionResult } from "../../game-base/actionResults/TalkActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { TalkChoice } from "../../game-base/actions/TalkAction";
import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { gameService } from "../../global";

export class EliasCharacter extends Character {
    public static readonly Alias: string = "Elias";
    private klaarCallback?: () => void;

    public constructor(klaarCallback?: () => void) {
        super(EliasCharacter.Alias);
        this.klaarCallback = klaarCallback;
    }

    public name(): string {
        return "Elias";
    }

    public talk(_choiceId?: number): ActionResult {
        if (_choiceId === 1) {
            return new TalkActionResult(
                this,
                ["Ik was ooit zoals jij. Op zoek naar antwoorden."],
                [new TalkChoice(3, "Wat is er met je gebeurd?"), new TalkChoice(2, "Waarom help je me?")]
            );
        }

        if (_choiceId === 2) {
            return new TalkActionResult(
                this,
                ["Omdat ik geloof dat iedereen een tweede kans verdient."],
                [new TalkChoice(3, "Wat is er met je gebeurd?"), new TalkChoice(4, "Wat is de laatste stap?")]
            );
        }

        if (_choiceId === 3) {
            return new TalkActionResult(
                this,
                [
                    "Ik was gevangen in mijn eigen verleden. Mijn fouten achtervolgden me.",
                    "Maar ik vond een manier om verder te gaan. Nu is het jouw beurt.",
                ],
                [new TalkChoice(4, "Wat is de laatste stap?")]
            );
        }

        // Laatste keuze - activeert de kamer-doorstap
        if (_choiceId === 4) {
            gameService.getPlayerSession().Flashback9Done = true;

            if (this.klaarCallback) {
                this.klaarCallback();
            }

            return new TextActionResult([
                "Een gids. Of misschien gewoon een schim uit je verleden. Dat hangt van jou af.",
                "Soms is het beter om niet alles te weten... Maar de antwoorden liggen hier, als je ze durft te vinden.",
                "Ga naar de laatste kamer en ontdek de waarheid.",
                "-Elias kijkt je strak aan.-",
            ]);
        }

        return new TalkActionResult(
            this,
            ["Wat wil je weten, reiziger?"],
            [new TalkChoice(1, "Wie ben jij?")]
        );
    }
}
