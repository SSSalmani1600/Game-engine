import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TalkActionResult } from "../../game-base/actionResults/TalkActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { TalkChoice } from "../../game-base/actions/TalkAction";
import { Character } from "../../game-base/gameObjects/Character";

export class Viskas extends Character {
    public static readonly Alias: string = "Viskas";
    private vraagIndex: number = 0;

    private kamerNamen: string[] = [
        "De kamer van beslissingen", // Correct voor vraag 1
        "De mistige gang",           // Correct voor vraag 2
        "De geheime boekenplank",    // Correct voor vraag 3
        "De wiskundige val",         // Correct voor vraag 4
        "De ontrafelende volgorde"   // Correct voor vraag 5
    ];

    public constructor() {
        super(Viskas.Alias);
    }

    public name(): string {
        return "Viskas";
    }

    public talk(choiceId?: number): ActionResult {
        const keuzes = this.generateChoices();

        if (choiceId !== undefined) {
            // Haal de gekozen tekst en het juiste antwoord op
            const gekozenTekst = this.kamerNamen[choiceId - 1]; // -1 omdat choiceId 1-gebaseerd is
            const juisteTekst = this.kamerNamen[this.vraagIndex]; // Gebruik vraagIndex voor het juiste antwoord

            if (gekozenTekst === juisteTekst) {
                this.vraagIndex++; // Ga naar de volgende vraag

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
                // Blijf bij dezelfde vraag als het antwoord fout is
                return new TalkActionResult(
                    this,
                    [
                        "Nee... dat klopt niet. Denk goed na en probeer het opnieuw.",
                        `Wat was de naam van kamer ${this.vraagIndex + 1}?`
                    ],
                    keuzes
                );
            }
        }

        // Eerste keer starten
        return new TalkActionResult(
            this,
            [
                "Welkom in de laatste uitdaging.",
                `Wat was de naam van kamer ${this.vraagIndex + 1}?`
            ],
            keuzes
        );
    }

    private generateChoices(): TalkChoice[] {
        return this.kamerNamen.map((naam, index) => {
            return new TalkChoice(index + 1, naam);
        });
    }
}
