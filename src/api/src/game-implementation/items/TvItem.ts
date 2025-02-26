import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { Examine } from "../../game-base/actions/ExamineAction";
import { Item } from "../../game-base/gameObjects/Item";
import { nextRoom } from "../actions/NextRoomAction";
import { Open } from "../actions/OpenAction";

export class TVItem extends Item implements Item {
    public static readonly Alias: string = "tv";

    public constructor() {
        super(TVItem.Alias);
    }

    public nextRoom(): ActionResult | undefined {
        throw new Error("Method not implemented.");
    }

    public name(): string {
        return "tv";
    }
}
