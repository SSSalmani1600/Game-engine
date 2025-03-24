import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { Action } from "../../game-base/actions/Action";
import { GameObject } from "../../game-base/gameObjects/GameObject";

@Interface
export abstract class nextRoom {
    public abstract nextRoom(): ActionResult | undefined;
}

export class nextRoomAction extends Action {
    public static readonly Alias: string = "nextRoom";

    public constructor() {
        super(nextRoomAction.Alias, true);
    }

    public name(): string {
        return "Volgende kamer";
    }

    public execute(_alias: string, gameObjects: GameObject[]): ActionResult | undefined {
        const gameObject: GameObject = gameObjects[0];

        if (gameObject.instanceOf(nextRoom)) {
            return gameObject.nextRoom();
        }
        return undefined;
    }
}
