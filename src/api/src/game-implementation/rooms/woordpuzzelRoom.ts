import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { Action } from "../../game-base/actions/Action";
import { ExamineAction } from "../../game-base/actions/ExamineAction";
import { TalkAction } from "../../game-base/actions/TalkAction";
import { GameObject } from "../../game-base/gameObjects/GameObject";
import { Room } from "../../game-base/gameObjects/Room";
import { PickUpAction } from "../actions/pickUp";
import { Muur } from "../items/muur";
import { PenItem } from "../items/pen";
import { WoordBord } from "../characters/woordenbord";
import { PlayerSession } from "../types";
import { gameService } from "../../global";
export class WoordPuzzelRoom extends Room {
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
        return [new Muur(), new PenItem(), new WoordBord()];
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
            actions.push(new PickUpAction());
        }
        if (playerSession.penPicked) {
            actions.push(new TalkAction());
        }
        return actions;
    }
}
