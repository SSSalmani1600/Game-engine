import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { Action } from "../../game-base/actions/Action";
import { ExamineAction } from "../../game-base/actions/ExamineAction";
import { TalkAction } from "../../game-base/actions/TalkAction";
import { GameObject } from "../../game-base/gameObjects/GameObject";
import { Room } from "../../game-base/gameObjects/Room";
import { EliasCharacter } from "../characters/EliasCharacter";
import { simple, SimpleAction } from "../../game-base/actions/SimpleAction";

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
            `De kamer was donker, slechts zwak verlicht door de glans van oude foto’s aan de muur. Mijn ademhaling versnelde toen mijn ogen de gezichten herkenden. Een vrouw. Een kind. Mijn vrouw. Mijn dochter. Een golf van emotie overspoelde me. 
            Hoe lang was het geleden sinds ik hen voor het laatst had gezien? Sinds ik hen had verloren? Mijn vingers gleden over de vergeelde foto's, en herinneringen stroomden terug, door de barrière in mijn geest heen. 
            Dit was waarvoor ik alles had gedaan, en toch had ik hen in mijn blinde ambitie weggejaagd. Maar misschien... misschien was het nog niet te laat. Misschien kon ik ontsnappen. Terugkeren naar wat echt belangrijk was.`,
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
            new SimpleAction("Ga naar de volgende kamer", () => gameService.transitionTo("Kamer10einde"))
        ];
    }
}
