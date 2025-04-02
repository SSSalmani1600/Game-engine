import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { Action } from "../../game-base/actions/Action";
import { ExamineAction } from "../../game-base/actions/ExamineAction";
import { TalkAction } from "../../game-base/actions/TalkAction";
import { SimpleAction } from "../../game-base/actions/SimpleAction"; // toegevoegd
import { GameObject } from "../../game-base/gameObjects/GameObject";
import { Room } from "../../game-base/gameObjects/Room";
import { EliasCharacter } from "../characters/EliasCharacter";

export class Flashback9Room extends Room {
    public static readonly Alias: string = "Flashback9";

    public constructor() {
        super(Flashback9Room.Alias);
        console.log("Flashback9Room is geregistreerd!");
    }

    public name(): string {
        return "Flashback9";
    }

    public images(): string[] {
        return ["achtergrond"];
    }

    public examine(): ActionResult | undefined {
        return new TextActionResult([
            "De kamer was schemerig, verlicht door oude foto's aan de muur. Mijn adem stokte toen ik hun gezichten herkende — mijn vrouw, mijn dochter. Herinneringen braken door de muur in mijn hoofd. Hierom had ik alles gedaan… en alles verloren. Maar misschien was het nog niet te laat. Misschien kon ik nog terug.",
        ]);
    }

    public objects(): GameObject[] {
        return [
            new EliasCharacter(),
        ];
    }

    public actions(): Action[] {
        return [
            new ExamineAction(),
            new TalkAction(),
            new SimpleAction("Ga naar de volgende kamer", "Volgende kamer"),
        ];
    }
}
