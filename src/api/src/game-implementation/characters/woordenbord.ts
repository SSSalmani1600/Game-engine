import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { Examine } from "../../game-base/actions/ExamineAction";
import { TalkActionResult } from "../../game-base/actionResults/TalkActionResult";
import { TalkChoice } from "../../game-base/actions/TalkAction";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { Character } from "../../game-base/gameObjects/Character";
import { PlayerSession } from "../types";
import { gameService } from "../../global";

export class WoordBord extends Character implements Examine {
    public static readonly Alias: string = "bord";

    public constructor() {
        super(WoordBord.Alias);
    }

    public name(): string {
        return "bord";
    }

    public examine(): ActionResult | undefined {
        return new TextActionResult(["bord is leeg, bekijk de muren voor hints"]);
    }

    public talk(_choiceId?: number): ActionResult | undefined {
        if (_choiceId === 1) {
            const playerSession: PlayerSession = gameService.getPlayerSession();

            if (playerSession.brilPicked) {
                return new TalkActionResult(
                    this,
                    [
                        "Je staat voor een puzzel. Kies het juiste woord om door te gaan." +
                        " \nHint: Dit volgt vaak op foute keuzes en misleiding.",
                    ],
                    [new TalkChoice(3, "Verlies"), new TalkChoice(4, "Eenzaamheid"), new TalkChoice(5, "Verleiding"), new TalkChoice(6, "Keuze")]
                );
            }

            return new TextActionResult(["Je moet eerst de bril pakken!"]);
        }

        if (_choiceId === 3) {
            return new TalkActionResult(
                this,
                [
                    "Goed zo! Je hebt het juiste woord gekozen: Verlies." +
                    " \nHint: Dit is de onvermijdelijke afgrond na financiële ondergang.",
                ],
                [new TalkChoice(8, "Eenzaamheid"), new TalkChoice(7, "Val"), new TalkChoice(9, "Macht"), new TalkChoice(10, "Keuze")]
            );
        }

        if (_choiceId === 7) {
            return new TalkActionResult(
                this,
                [
                    "Correct! Je hebt 'Val' gekozen." +
                    " \nHint: Wanneer je alles kwijt bent, komt er soms een kans die te mooi lijkt om waar te zijn.",
                ],
                [new TalkChoice(12, "Strijd"), new TalkChoice(13, "Angst"), new TalkChoice(14, "Macht"), new TalkChoice(11, "Verleiding")]
            );
        }

        if (_choiceId === 11) {
            return new TalkActionResult(
                this,
                [
                    "Goed gedaan! 'Verleiding' is het juiste antwoord." +
                    " \nHint: Maar niets komt zonder een prijs. Dit is waar je jezelf moet bewijzen.",
                ],
                [new TalkChoice(16, "Keuze"), new TalkChoice(15, "Strijd"), new TalkChoice(17, "Eenzaamheid")]
            );
        }

        if (_choiceId === 15) {
            return new TalkActionResult(
                this,
                [
                    "Correct! 'Strijd' is de sleutel." +
                    " \nNu ben je bijna bij het einde. Er is nog één laatste keuze.",
                ],
                [new TalkChoice(18, "Keuze"), new TalkChoice(19, "Macht"), new TalkChoice(20, "Eenzaamheid")]
            );
        }

        if (_choiceId === 18) {
            const playerSession: PlayerSession = gameService.getPlayerSession();
            playerSession.woordPuzzelklaar = true;
            return new TextActionResult([
                "Gefeliciteerd! Je hebt de puzzel opgelost. De reis door verlies, val, verleiding en strijd heeft je tot een keuze gebracht." +
                " De vraag blijft: was het de juiste?",
            ]);
        }

        // Foutieve keuzes
        if (_choiceId === 4 || _choiceId === 5 || _choiceId === 6) {
            return new TextActionResult([
                "Hmm, dat is niet het juiste antwoord. De oplossing ligt dichterbij dan je denkt. Probeer opnieuw.",
            ]);
        }

        if (_choiceId === 8 || _choiceId === 9 || _choiceId === 10) {
            return new TextActionResult([
                "Helaas, dat is niet het juiste antwoord. Probeer het opnieuw, de juiste keuze is dichterbij dan je denkt!",
            ]);
        }

        if (_choiceId === 16 || _choiceId === 17 || _choiceId === 19 || _choiceId === 20) {
            return new TextActionResult([
                "Hmm, dat lijkt niet het juiste pad. Denk nog eens goed na. De juiste keuze brengt je dichter bij de oplossing.",
            ]);
        }

        if (_choiceId === 2) {
            const playerSession: PlayerSession = gameService.getPlayerSession();
            playerSession.searchingHint = true;
            return new TextActionResult([
                "Bekijk de muren goed ;)",
                "Misschien is de oplossing dichterbij dan je denkt. Probeer je gedachten te concentreren!",
            ]);
        }

        return new TalkActionResult(
            this,
            [
                "De woordpuzzel is begonnen. Kies een optie.",
            ],
            [new TalkChoice(1, "Start met raden"), new TalkChoice(2, "Zoek een hint")]
        );
    }
}
