import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { Action } from "../../game-base/actions/Action";
import { ExamineAction } from "../../game-base/actions/ExamineAction";
import { TalkAction } from "../../game-base/actions/TalkAction";
import { GameObject } from "../../game-base/gameObjects/GameObject";
import { Room } from "../../game-base/gameObjects/Room";
import { PickUpAction } from "../actions/pickUp";
import { Muur } from "../items/muur";
import { WoordBord } from "../characters/woordenbord";
import { PlayerSession } from "../types";
import { gameService } from "../../global";
import { kamer5 } from "./Kamer5";
import { Simple, SimpleAction } from "../../game-base/actions/SimpleAction";
import { Kast } from "../items/kast";
import { BrilItem } from "../items/bril";
export class WoordPuzzelRoom extends Room implements Simple {
    public static readonly Alias: string = "WoordPuzzel";

    public constructor() {
        super(WoordPuzzelRoom.Alias);
    }

    public name(): string {
        return "WoordPuzzel";
    }

    public images(): string[] {
        return ["woordpuzzel-1"];
    }

    public objects(): GameObject[] {
        const playerSession: PlayerSession = gameService.getPlayerSession();
        const objects: GameObject[] = [new Muur(), new WoordBord()];
        if (playerSession.searchingHint) {
            objects.push(new Kast());
        }
        if (playerSession.viewedWall) {
            objects.push(new BrilItem());
        }
        return objects;
    }

    public examine(): ActionResult | undefined {
        return new TextActionResult([
            "Je stapt de kamer binnen. Mist kringelt over de vloer, een enkele lamp flikkert in de verte. Aan de muur hangt een bord met een onafgemaakte galg. Onder je voet knispert een vergeelde foto—een handdruk, een gesloten deur. Een stem fluistert uit de duisternis: \"Raad het juiste woord om door te kunnen...\"",
        ]);
    }

    public actions(): Action[] {
        const actions: Action[] = [new ExamineAction()];
        const playerSession: PlayerSession = gameService.getPlayerSession();
        if (playerSession.viewedWall) {
            actions.push(new PickUpAction(), new TalkAction());
        }
        if (playerSession.woordPuzzelklaar) {
            actions.push(new SimpleAction("WoordPuzzel", "Volgende kamer"));
        }
        return actions;
    }

    public simple(alias: string): ActionResult | undefined {
        if (alias === "WoordPuzzel") {
            const room: Room = new kamer5();

            gameService.getPlayerSession().currentRoom = room.alias;

            return room.examine();
        }

        return undefined;
    }
}
