import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { Action } from "../../game-base/actions/Action";
import { ExamineAction } from "../../game-base/actions/ExamineAction";
import { TalkAction } from "../../game-base/actions/TalkAction";
import { SimpleAction, Simple } from "../../game-base/actions/SimpleAction";
import { GameObject } from "../../game-base/gameObjects/GameObject";
import { Room } from "../../game-base/gameObjects/Room";
import { EliasCharacter } from "../characters/EliasCharacter";
import { gameService } from "../../global";
import { PlayerSession } from "../types";
import { Kamer10 } from "./Kamer10";

export class Flashback9Room extends Room implements Simple {
    public static readonly Alias: string = "Flashback9";
    private elias: EliasCharacter;

    public constructor() {
        super(Flashback9Room.Alias);
        this.elias = new EliasCharacter();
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
            this.elias,
        ];
    }

    public actions(): Action[] {
        const playerSession: PlayerSession = gameService.getPlayerSession();

        const actions: Action[] = [
            new ExamineAction(),
            new TalkAction(),
        ];

        if (playerSession.Flashback9Done) {
            actions.push(new SimpleAction("Flashback9Room", "Ga naar de volgende kamer"));
        }

        return actions;
    }

    public simple(alias: string): ActionResult | undefined {
        if (alias === "Flashback9Room") {
            const room: Room = new Kamer10();

            gameService.getPlayerSession().currentRoom = room.alias;

            return room.examine();
        }
        return undefined;
    }
}
