import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { Character } from "../../game-base/gameObjects/Character";
import { TalkActionResult } from "../../game-base/actionResults/TalkActionResult";
import { TalkChoice } from "../../game-base/actions/TalkAction";
import { gameService } from "../../global";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { SwitchPageActionResult } from "../../game-implementation/actionResults/SwitchPageActionResult";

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
                    new TalkChoice(2, "Gebruik Keypad"),
                ]
            );
        }

        if (choiceId === 2) {
            return new SwitchPageActionResult("keypad");
            gameService.getPlayerSession().RekensomSolved = true;
        }

        if (gameService.getPlayerSession().RekensomSolved) {
            // eslint-disable-next-line @typescript-eslint/typedef
            const rekenbord = gameService.getGameObjectByAlias(Rekenbord.Alias);
            if (rekenbord) {
                return gameService.executeAction("talk:Rekenbord:3", [rekenbord]);
            }
        }

        if (choiceId === 3) {
            if (gameService.getPlayerSession().RekensomSolved) {
                return new TextActionResult([
                    "Dat klopt! Goed gedaan!",
                    "De deur naar de volgende kamer is nu open.",
                ]);
            }
            else {
                return new TalkActionResult(
                    this,
                    ["Helaas, dat is niet correct. Probeer het opnieuw."],
                    [
                        new TalkChoice(2, "Gebruik Keypad"),
                    ]
                );
            }
        }

        return undefined;
    }
}
