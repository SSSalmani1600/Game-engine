import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { Room } from "../../game-base/gameObjects/Room";
import { Action } from "../../game-base/actions/Action";
import { ExamineAction } from "../../game-base/actions/ExamineAction";
import { GameObject } from "../../game-base/gameObjects/GameObject";
import { ShadowmanCharacter } from "../characters/shadowman";
import { ContractItem } from "../items/contract";
import { PenItem } from "../items/pen";
import { TalkAction } from "../../game-base/actions/TalkAction";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { PickUpAction } from "../actions/pickUp";
import { gameService } from "../../global";
import { PlayerSession } from "../types";
import { SignAction } from "../actions/signContract";
import { WoordPuzzelRoom } from "./woordPuzzelRoom_p2";
import { Simple, SimpleAction } from "../../game-base/actions/SimpleAction";

export class FlashbackRoom2 extends Room implements Simple {
    public static readonly Alias: string = "Flashback_2";

    public constructor() {
        super(FlashbackRoom2.Alias);
    }

    public name(): string {
        return "FlashBack Lifestory-2";
    }

    public images(): string[] {
        return ["Flashback2_1"];
    }

    public objects(): GameObject[] {
        return [new ShadowmanCharacter(), new ContractItem(), new PenItem()];
    }

    public examine(): ActionResult | undefined {
        return new TextActionResult([
            "Ik herinner me die beslissing nog alsof het gisteren was. De kamer was duister, slechts verlicht door een zwakke bureaulamp. Het tikken van een zakhorloge vulde de ruimte, als een dreigend aftellen. De deur ging langzaam open, en een schaduwachtige gestalte stapte naar binnen. In zijn handen hield hij een gesloten dossier. Hij liep naar de tafel en legde het voor me neer. Met een trage, berekende beweging schoof hij een pen naar mijn kant. 'Het is tijd om een keuze te maken,' sprak hij met een stem die klonk als krassend papier.",
        ]);
    }

    public actions(): Action[] {
        const actions: Action[] = [new ExamineAction(), new TalkAction()];
        const playerSession: PlayerSession = gameService.getPlayerSession();
        if (playerSession.penPicked) {
            actions.push(new SignAction());
        }
        if (playerSession.knowsAboutcontract) {
            actions.push(new PickUpAction());
        }
        if (playerSession.signedContract) {
            actions.push(new SimpleAction("Flashback_2", "next room (werkt)"));
        }
        return actions;
    }

    public simple(alias: string): ActionResult | undefined {
        if (alias === "Flashback_2") {
            const room: Room = new WoordPuzzelRoom();

            gameService.getPlayerSession().currentRoom = room.alias;

            return room.examine();
        }

        return undefined;
    }
}
