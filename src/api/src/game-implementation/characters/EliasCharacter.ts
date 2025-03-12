import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TalkActionResult } from "../../game-base/actionResults/TalkActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { TalkChoice } from "../../game-base/actions/TalkAction";
import { Character } from "../../game-base/gameObjects/Character";

export class EliasCharacter extends Character {
    public static readonly Alias: string = "Elias";

    public constructor() {
        super(EliasCharacter.Alias);
    }

    public name(): string {
        return "Elias";
    }

    public talk(_choiceId?: number): ActionResult | undefined {
        if (_choiceId === 1) {
            return new TalkActionResult(
                this,
                [
                    "Je bent verdwaald in je herinneringen... Maar waarom?",
                    "-Elias kijkt je strak aan.-"
                ],
                [new TalkChoice(3, "Wie ben jij?")]
            );
        }

        if (_choiceId === 3) {
            return new TextActionResult([
                "Een gids. Of misschien gewoon een schim uit je verleden. Dat hangt van jou af. Soms is het beter om niet alles te weten... Maar de antwoorden liggen hier, als je ze durft te vinden. Ga naar de laatste kamer en ontdek de waarheid.",
                "-Elias kijkt je strak aan.-"
            ]);
        }
        
        return new TalkActionResult(
            this,
            [
                "Elias wacht geduldig op je vraag..."
            ],
            [new TalkChoice(1, "Waar ben ik?")]
        );
    }
}
