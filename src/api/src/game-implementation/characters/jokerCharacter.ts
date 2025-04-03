import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TalkActionResult } from "../../game-base/actionResults/TalkActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { Examine } from "../../game-base/actions/ExamineAction";
import { TalkChoice } from "../../game-base/actions/TalkAction";
import { Character } from "../../game-base/gameObjects/Character";
import { gameService } from "../../global";
import { PlayerSession } from "../types";

export class Joker extends Character implements Examine {
    public static readonly Alias: string = "Joker";
    private currentQuestion: number = 1;

    public constructor() {
        super(Joker.Alias);
    }

    public name(): string {
        return "Joker";
    }

    public examine(): ActionResult | undefined {
        return new TextActionResult([
            "Er staat een man staat achter je en achter him staat een tv.",
        ]);
    }

    public talk(choiceId?: number): ActionResult | undefined {
        if (!choiceId) {
            return this.startPuzzle(); // Starts the puzzle on the first interaction
        }

        switch (choiceId) {
            case 1:
                this.currentQuestion = 1;
                return this.showQuestion1();

            case 2:
            case 3:
            case 4:
                if (choiceId === 2) {
                    this.currentQuestion = 2;
                    return this.showQuestion2();
                }
                else {
                    return this.showTryAgain();
                }

            case 5:
            case 6:
            case 7:
                if (choiceId === 5) {
                    this.currentQuestion = 3;
                    return this.showQuestion3();
                }
                else {
                    return this.showTryAgain();
                }

            case 8:
            case 9:
            case 10:
                if (choiceId === 8) {
                    const playerSession: PlayerSession = gameService.getPlayerSession();
                    playerSession.completedMultiSelect = true;
                    playerSession.knowsAboutdoor = true;

                    return new TextActionResult([
                        "Gefeliciteerd! Je hebt de puzzel opgelost.",
                        "Deze kennis zal je verder helpen in het spel!",
                        "Je hebt nu kennis over de deur.",
                    ]);
                }
                else {
                    return this.showTryAgain();
                }

            case 99: // Try again
                switch (this.currentQuestion) {
                    case 1:
                        return this.showQuestion1();
                    case 2:
                        return this.showQuestion2();
                    case 3:
                        return this.showQuestion3();
                    default:
                        return this.startPuzzle(); // Starts the puzzle if no question is selected
                }

            default:
                return this.startPuzzle(); // Default fallback
        }
    }

    // First question
    private showQuestion1(): TalkActionResult {
        return new TalkActionResult(
            this,
            ["Wat is de functie van mitochondriën in de cel?"],
            [
                new TalkChoice(2, "Ze produceren ATP"),
                new TalkChoice(3, "Ze slaan genetische informatie op"),
                new TalkChoice(4, "Ze transporteren bloed"),
            ]
        );
    }

    // Second question
    private showQuestion2(): TalkActionResult {
        return new TalkActionResult(
            this,
            [
                "Correct! Mitochondriën produceren ATP.",
                "Welke gebeurtenis begon in 1914?",
            ],
            [
                new TalkChoice(7, "De Amerikaanse Burgeroorlog"),
                new TalkChoice(6, "Wereldoorlog II"),
                new TalkChoice(5, "Wereldoorlog I"),
            ]
        );
    }

    // Third question
    private showQuestion3(): TalkActionResult {
        return new TalkActionResult(
            this,
            [
                "Inderdaad, Wereldoorlog I begon in 1914!",
                "Wat is de hoofdstad van Frankrijk?",
            ],
            [
                new TalkChoice(9, "Lyon"),
                new TalkChoice(8, "Parijs"),
                new TalkChoice(10, "Marseille"),
            ]
        );
    }

    private showTryAgain(): TalkActionResult {
        let message: string = "";

        switch (this.currentQuestion) {
            case 1:
                message = "Helaas, fout antwoord. Probeer het nog eens!";
                break;
            case 2:
                message = "Helaas, fout antwoord. Probeer het nog eens!";
                break;
            case 3:
                message = "Helaas, fout antwoord. Probeer het nog eens!";
                break;
        }

        return new TalkActionResult(
            this,
            [message],
            [new TalkChoice(99, "Probeer opnieuw")]
        );
    }

    // Start the puzzle with the first question
    private startPuzzle(): ActionResult {
        this.currentQuestion = 1;
        return new TalkActionResult(
            this,
            [
                "Welkom bij de studiekamer puzzel!",
                "Laten we beginnen met een eenvoudige vraag.",
            ],
            [new TalkChoice(1, "Start de puzzel")]
        );
    }
}
