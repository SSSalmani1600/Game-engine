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
                [
                    "Je bent verdwaald in je eigen herinneringen... Maar waarom ben je hier?",
                    "-Elias kijkt je doordringend aan, zijn ogen weerspiegelen iets onverklaarbaars.-",
                ],
                [new TalkChoice(2, "Ik weet het niet..."), new TalkChoice(3, "Wie ben jij?")]
            );
        }

        if (_choiceId === 2) {
            return new TalkActionResult(
                this,
                [
                    "Herinneringen kunnen een vloek of een zegen zijn. Maar de waarheid... die ligt altijd verborgen in de schaduw.",
                    "-Zijn stem klinkt zacht, maar met een zekere urgentie.-",
                ],
                [new TalkChoice(4, "Welke waarheid?"), new TalkChoice(5, "Laat me met rust.")]
            );
        }

        if (_choiceId === 3) {
            return new TalkActionResult(
                this,
                [
                    "Ik ben slechts een gids in deze vergane wereld van herinneringen. Mijn rol is niet om je antwoorden te geven, maar om je de juiste vragen te laten stellen.",
                    "-Hij glimlacht, maar er schuilt iets melancholisch in zijn uitdrukking.-",
                ],
                [new TalkChoice(4, "Ik ben er klaar voor.")]
            );
        }

        if (_choiceId === 4) {
            gameService.getPlayerSession().Flashback9Done = true;

            if (this.klaarCallback) {
                this.klaarCallback();
            }

            return new TextActionResult([
                "De waarheid ligt begraven in de mist van je herinneringen. Je moet verder zoeken, verder denken... maar wees gewaarschuwd, niet alles is wat het lijkt.",
            ]);
        }

        if (_choiceId === 5) {
            return new TextActionResult([
                "Elias zwijgt en verdwijnt langzaam in de schaduwen. Je voelt een onbehaaglijk gevoel, alsof je iets belangrijks hebt gemist.",
            ]);
        }

        return new TalkActionResult(
            this,
            [
                "Elias kijkt je zwijgend aan, wachtend op je vraag...",
            ],
            [new TalkChoice(1, "Waar ben ik?"), new TalkChoice(3, "Wie ben jij?")]
        );
    }
}
