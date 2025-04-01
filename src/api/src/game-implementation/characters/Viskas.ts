import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TalkActionResult } from "../../game-base/actionResults/TalkActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { TalkChoice } from "../../game-base/actions/TalkAction";
import { Character } from "../../game-base/gameObjects/Character";

export class Viskas extends Character {
    public static readonly Alias: string = "Viskas";
    private vraagIndex: number = 0;

    private kamerNamen: string[] = [
        "De kamer van beslissingen",
        "De mistige gang",
        "De geheime boekenplank",
        "De wiskundige val",
        "De ontrafelende volgorde"
    ];

    public constructor() {
        super(Viskas.Alias);
    }

    public name(): string {
        return "Viskas";
    }

    public talk(choiceId?: number): ActionResult {
        if (choiceId !== undefined) {
            // 🔑 Correcte vergelijking op index
            if (choiceId - 1 === this.vraagIndex) {
                this.vraagIndex++;

                if (this.vraagIndex >= this.kamerNamen.length) {
                    return new TextActionResult([
                        "Viskas glimlacht: 'Je hebt het mysterie doorgrond.'",
                        "De lucht verandert. Je voelt dat de laatste deur zich opent."
                    ]);
                }

                return new TalkActionResult(
                    this,
                    [
                        "Juist! Volgende vraag:",
                        `Wat was de naam van kamer ${this.vraagIndex + 1}?`
                    ],
                    this.generateChoices()
                );
            } else {
                return new TalkActionResult(
                    this,
                    [
                        "Nee... dat klopt niet. Denk goed na en probeer het opnieuw.",
                        `Wat was de naam van kamer ${this.vraagIndex + 1}?`
                    ],
                    this.generateChoices()
                );
            }
        }

        return new TalkActionResult(
            this,
            [
                "Welkom in de laatste uitdaging.",
                `Wat was de naam van kamer ${this.vraagIndex + 1}?`
            ],
            this.generateChoices()
        );
    }

    private generateChoices(): TalkChoice[] {
        return this.kamerNamen.map((naam, index) => {
            return new TalkChoice(index + 1, naam);
        });
    }
}
    