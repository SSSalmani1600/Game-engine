import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { Character } from "../../game-base/gameObjects/Character";
import { TalkActionResult } from "../../game-base/actionResults/TalkActionResult";
import { TalkChoice } from "../../game-base/actions/TalkAction";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { gameService } from "../../global";
import { Examine } from "../../game-base/actions/ExamineAction";

export class MysteriousMan extends Character implements Examine {
    public static readonly Alias: string = "MysteriousMan";

    public constructor() {
        super(MysteriousMan.Alias);
    }

    public name(): string {
        return "Mysterieuze man";
    }

    public examine(): ActionResult | undefined {
        return new TextActionResult([
            "Een mysterieuze man staat achter je, gehuld in een donkere capuchon.",
        ]);
    }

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
            gameService.getPlayerSession().Flashback7Done = true;
            return new TextActionResult([
                "Goed. Maar onthoud, er is altijd een prijs."]);
        }

        if (choiceId === 8) {
            gameService.getPlayerSession().Flashback7Done = true;
            return new TextActionResult([
                "Ik ben de enige die je kan helpen. Je hebt geen andere keuze.",
            ]);
        }

        gameService.getPlayerSession().Flashback7ChangePic = true;

        return new TalkActionResult(
            this,
            ["Zware lasten heb je op je schouders hè?"],
            [new TalkChoice(1, "Wie ben je?")]
        );
    }
}
