import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TalkActionResult } from "../../game-base/actionResults/TalkActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { TalkChoice } from "../../game-base/actions/TalkAction";
import { Character } from "../../game-base/gameObjects/Character";
import { gameService } from "../../global";

export class ShadowmanCharacter extends Character {
    public static readonly Alias: string = "Shadowman";

    public constructor() {
        super(ShadowmanCharacter.Alias);
    }

    public name(): string {
        return "Shadowman";
    }

    public talk(_choiceId?: number): ActionResult | undefined {
        if (_choiceId === 1) {
            return new TalkActionResult(
                this,
                [
                    "Een zakelijke kans. Een tweede kans, misschien.",
                    "-De schaduwfiguur leunt iets naar voren.-",
                ],
                [new TalkChoice(3, "Oke, wat precies?"), new TalkChoice(11, "Waarom zou ik je vertrouwen?")]
            );
        }

        if (_choiceId === 3) {
            gameService.getPlayerSession().knowsAboutcontract = true;

            return new TextActionResult(["bla,blab,bsaldasdlsdald hier is het contract"]);
        }
        if (_choiceId === 3) {
            return new TalkActionResult(
                this,
                [
                    "Een zakelijke kans. Een tweede kans, misschien.",
                    "-De schaduwfiguur leunt iets naar voren.-",
                ],
                [new TalkChoice(3, "Oke, wat precies?"), new TalkChoice(11, "Waarom zou ik je vertrouwen?")]
            );
        }
        return new TalkActionResult(
            this,
            [
                "De schaduwman staat voor je met een document in zijn handen. Zijn houding is ontspannen, maar er schuilt iets dreigends in zijn stem.",
            ],
            [new TalkChoice(1, "Wie ben jij?"), new TalkChoice(2, "Wat heb je in je handen?")]
        );
    }
}
