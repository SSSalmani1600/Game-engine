import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { Open } from "../actions/OpenAction";
import { nextRoom } from "../actions/NextRoomAction";
import { Item } from "../../game-base/gameObjects/Item";

export class RemoteItem extends Item implements Open, nextRoom {
    public static readonly Alias: string = "remote";

    public constructor() {
        super(RemoteItem.Alias);
    }

    public name(): string {
        return "remote";
    }

    public interact(): ActionResult {
        return this.turnOffTV();
    }

    public open(): ActionResult {
        return this.turnOffTV();
    }

    public nextRoom(): ActionResult {
        return this.moveToNextRoom();
    }
}
