import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TalkActionResult } from "../../game-base/actionResults/TalkActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { TalkChoice } from "../../game-base/actions/TalkAction";
import { Character } from "../../game-base/gameObjects/Character";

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
        // Als er nog geen keuze is gemaakt, geef de startdialoog met opties.
        if (_choiceId === undefined) {
            return new TalkActionResult(
                this,
                ["Welkom, reiziger.", "Kies een optie om verder te praten."],
                this.generateChoices()
            );
        }
        // Optie 1: Vertel me meer.
        if (_choiceId === 1) {
            return new TalkActionResult(
                this,
                [
                    "Ik herinner me tijden vol hoop en pijn, waarin alles veranderde. Het is een verhaal van verlies en verlossing dat ik liever in stilte bewaar, maar ik kan het met je delen.",
                ],
                this.generateChoices()
            );
        }
        // Optie 2: Ik wil weten wat er gebeurd is.
        if (_choiceId === 2) {
            return new TalkActionResult(
                this,
                [
                    "Sommige herinneringen vervagen, maar ik kan je vertellen wat er gebeurd is, als je bereid bent te luisteren.",
                ],
                this.generateChoices()
            );
        }
        // Optie 3: Laat me naar de laatste kamer gaan (afsluiting).
        if (_choiceId === 3) {
            if (this.klaarCallback) {
                this.klaarCallback();
            }
            return new TextActionResult([
                "Een gids. Of misschien gewoon een schim uit je verleden. Dat hangt van jou af. Soms is het beter om niet alles te weten... Maar de antwoorden liggen hier, als je ze durft te vinden. Ga naar de laatste kamer en ontdek de waarheid.",
                "-Elias kijkt je strak aan.-",
            ]);
        }
        // Als er een ongeldige keuze is gemaakt, geef een fallback.
        return new TalkActionResult(this, ["Kies een geldige optie."], this.generateChoices());
    }

    private generateChoices(): TalkChoice[] {
        return [
            new TalkChoice(1, "Vertel me meer."),
            new TalkChoice(2, "Ik wil weten wat er gebeurd is."),
            new TalkChoice(3, "Laat me naar de laatste kamer gaan."),
        ];
    }
}
