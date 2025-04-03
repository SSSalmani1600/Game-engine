import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TalkActionResult } from "../../game-base/actionResults/TalkActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { TalkChoice } from "../../game-base/actions/TalkAction";
import { Character } from "../../game-base/gameObjects/Character";

export class Viskas extends Character {
    public static readonly Alias: string = "Viskas";

    public constructor() {
        super(Viskas.Alias);
    }

    public name(): string {
        return "Viskas";
    }

    public talk(choiceId?: number): ActionResult {
        if (choiceId === 1) {
            return new TalkActionResult(
                this,
                ["Wat was de naam van kamer 1?"],
                [
                    new TalkChoice(3, "De kamer van beslissingen"),
                    new TalkChoice(4, "De mistige gang"),
                    new TalkChoice(5, "De geheime boekenplank"),
                    new TalkChoice(6, "De wiskundige val"),
                ]
            );
        }

        if (choiceId === 3) {
            return new TalkActionResult(
                this,
                [
                    "Correct! Kamer 1 was inderdaad 'De kamer van beslissingen'.",
                    "Wat was de naam van kamer 2?",
                ],
                [
                    new TalkChoice(7, "De mistige gang"),
                    new TalkChoice(8, "De geheime boekenplank"),
                    new TalkChoice(9, "De ontrafelende volgorde"),
                    new TalkChoice(10, "De kamer van beslissingen"),
                ]
            );
        }

        if (choiceId === 7) {
            return new TalkActionResult(
                this,
                ["Goed gedaan! Kamer 2 was 'De mistige gang'.", "Wat was de naam van kamer 3?"],
                [
                    new TalkChoice(11, "De geheime boekenplank"),
                    new TalkChoice(12, "De wiskundige val"),
                    new TalkChoice(13, "De mistige gang"),
                    new TalkChoice(14, "De ontrafelende volgorde"),
                ]
            );
        }

        if (choiceId === 11) {
            return new TalkActionResult(
                this,
                ["Precies! Kamer 3 was 'De geheime boekenplank'.", "Wat was de naam van kamer 4?"],
                [
                    new TalkChoice(15, "De wiskundige val"),
                    new TalkChoice(16, "De kamer van beslissingen"),
                    new TalkChoice(17, "De mistige gang"),
                    new TalkChoice(18, "De ontrafelende volgorde"),
                ]
            );
        }

        if (choiceId === 15) {
            return new TalkActionResult(
                this,
                ["Juist! Kamer 4 was 'De wiskundige val'.", "Laatste vraag: Wat was de naam van kamer 5?"],
                [
                    new TalkChoice(19, "De ontrafelende volgorde"),
                    new TalkChoice(20, "De geheime boekenplank"),
                    new TalkChoice(21, "De kamer van beslissingen"),
                    new TalkChoice(22, "De mistige gang"),
                ]
            );
        }

        if (choiceId === 19) {
            return new TextActionResult([
                "Gefeliciteerd! Je hebt alle kamers correct onthouden.",
                "Viskas knikt goedkeurend. De waarheid is onthuld.",
            ]);
        }

        // Foute antwoorden
        if ([4, 5, 6, 8, 9, 10, 12, 13, 14, 16, 17, 18, 20, 21, 22].includes(choiceId!)) {
            return new TextActionResult(["Hmm, dat is niet juist. Probeer het opnieuw en denk goed na."]);
        }

        return new TalkActionResult(
            this,
            ["Welkom bij de test van herinnering.", "Ben je klaar om te starten?"],
            [new TalkChoice(1, "Start de test")]
        );
    }
}
