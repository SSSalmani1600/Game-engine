import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { Character } from "../../game-base/gameObjects/Character";
import { TalkActionResult } from "../../game-base/actionResults/TalkActionResult";
import { TalkChoice } from "../../game-base/actions/TalkAction";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { gameService } from "../../global";
import { PlayerSession } from "../types";

export class MysteriousMan extends Character {
    public static readonly Alias: string = "MysteriousMan";

    public constructor() {
        super(MysteriousMan.Alias);
    }

    public name(): string {
        return "Mysterieuze man";
    }

    // public nextRoom(): ActionResult {
    //     return this.moveToNextRoom();
    // }

    public talk(choiceId?: number): ActionResult | undefined {
        if (choiceId === 1) {
            return new TalkActionResult(
                this,
                [
                    "Ik ben de enige die kan helpen met het verlichten van je lasten.",
                ],
                [
                    new TalkChoice(2, "Hoe dan?"),
                    new TalkChoice(3, "Waarom zou je dat doen?"),
                ]
            );
        }

        if (choiceId === 2) {
            return new TalkActionResult(
                this,
                [
                    "Het is simpel, ik heb middelen die je kunnen helpen.",
                    "Maar er is altijd een prijs. Alles heeft een prijs.",
                ],
                [
                    new TalkChoice(4, "Wat voor prijs?"),
                    new TalkChoice(5, "Wat zijn deze middelen?"),
                ]
            );
        }

        if (choiceId === 3) {
            return new TalkActionResult(
                this,
                [
                    "Waarom zou ik het doen? Omdat ik je pijn begrijp.",
                    "Maar denk goed na, de keuze is aan jou. Ik kan je helpen, maar er is altijd een prijs.",
                ],
                [
                    new TalkChoice(4, "Wat voor prijs?"),
                    new TalkChoice(6, "Waarom wil je me helpen?"),
                ]
            );
        }

        if (choiceId === 4) {
            return new TalkActionResult(
                this,
                [
                    "De prijs is niet altijd in geld. Soms is het iets wat je liever niet zou verliezen.",
                    "Ben je bereid om dat te riskeren?",
                ],
                [
                    new TalkChoice(7, "Ik ben bereid te riskeren wat nodig is."),
                    new TalkChoice(8, "Wat bedoel je precies?"),
                ]
            );
        }

        if (choiceId === 5) {
            return new TalkActionResult(
                this,
                [
                    "Middelen die ik heb, kunnen je schuld verminderen of zelfs volledig verdwijnen.",
                    "Maar zoals altijd, is er een prijs die je ervoor moet betalen.",
                ],
                [
                    new TalkChoice(7, "Ik ben bereid te riskeren wat nodig is."),
                    new TalkChoice(8, "Wat bedoel je precies?"),
                ]
            );
        }

        if (choiceId === 6) {
            return new TalkActionResult(
                this,
                [
                    "Ik wil je helpen omdat ik je zie. Je hebt hulp nodig, en ik kan die geven.",
                    "Maar wees gewaarschuwd, er zijn altijd gevolgen.",
                ],
                [
                    new TalkChoice(7, "Ik ben bereid te riskeren wat nodig is."),
                    new TalkChoice(8, "Waarom zou ik jou vertrouwen?"),
                ]
            );
        }

        if (choiceId === 7) {
            return this.moveToNextRoom();
        }

        if (choiceId === 8) {
            return this.moveToNextRoom();
        }

        return new TalkActionResult(
            this,
            ["Zware lasten heb je op je schouders hè?"],
            [new TalkChoice(1, "Wie ben je?")]
        );
    }

    private moveToNextRoom(): ActionResult {
        const playerSession: PlayerSession = gameService.getPlayerSession();

        playerSession.previousRoom = playerSession.currentRoom;

        playerSession.currentRoom = "Flashback9";

        return new TextActionResult([
              `De kamer was donker, slechts zwak verlicht door de glans van oude foto’s aan de muur. Mijn ademhaling versnelde toen mijn ogen de gezichten herkenden. Een vrouw. Een kind. Mijn vrouw. Mijn dochter. Een golf van emotie overspoelde me. 
            Hoe lang was het geleden sinds ik hen voor het laatst had gezien? Sinds ik hen had verloren? Mijn vingers gleden over de vergeelde foto's, en herinneringen stroomden terug, door de barrière in mijn geest heen. 
            Dit was waarvoor ik alles had gedaan, en toch had ik hen in mijn blinde ambitie weggejaagd. Maar misschien... misschien was het nog niet te laat. Misschien kon ik ontsnappen. Terugkeren naar wat echt belangrijk was.`,
        ]);
    }
}
