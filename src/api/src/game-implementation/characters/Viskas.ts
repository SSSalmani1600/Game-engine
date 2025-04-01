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
        console.log(`Huidige vraagIndex: ${this.vraagIndex}`);
        console.log(`Gekozen choiceId: ${choiceId}`);

        // Als de speler een keuze maakt
        if (choiceId !== undefined) {
            // Controleer of de keuze geldig is
            if (choiceId < 1 || choiceId > this.kamerNamen.length) {
                console.log("Ongeldige keuze ontvangen.");
                return new TalkActionResult(
                    this,
                    [
                        "Ongeldige keuze. Probeer het opnieuw.",
                        `Wat was de naam van kamer ${this.vraagIndex + 1}?`
                    ],
                    this.generateChoices()
                );
            }

            // Haal de gekozen tekst en het juiste antwoord op
            const gekozenTekst = this.kamerNamen[choiceId - 1]; // -1 omdat choiceId 1-gebaseerd is
            const juisteTekst = this.kamerNamen[this.vraagIndex]; // Gebruik vraagIndex voor het juiste antwoord

            console.log(`Gekozen tekst: ${gekozenTekst}`);
            console.log(`Juiste tekst: ${juisteTekst}`);

            if (gekozenTekst === juisteTekst) {
                console.log("Correct antwoord gegeven.");
                this.vraagIndex++; // Ga naar de volgende vraag

                if (this.vraagIndex >= this.kamerNamen.length) {
                    console.log("Alle vragen correct beantwoord.");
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
                console.log("Fout antwoord gegeven.");
                // Blijf bij dezelfde vraag als het antwoord fout is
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

        // Start de quiz
        console.log("Start de eerste vraag.");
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
        // Genereer keuzes voor de speler
        return this.kamerNamen.map((naam, index) => {
            return new TalkChoice(index + 1, naam);
        });
    }
}
