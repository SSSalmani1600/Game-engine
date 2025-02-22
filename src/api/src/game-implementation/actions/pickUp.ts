import { Action } from "../../game-base/actions/Action";
import { GameObject } from "../../game-base/gameObjects/GameObject";
import { ActionResult } from "../../game-base/actionResults/ActionResult";

@Interface
export abstract class PickUp {
    public abstract PickUp(): ActionResult | undefined;
}

export class PickUpAction extends Action {
    public static readonly Alias: string = "Pick Up";
    public constructor() {
        super(PickUpAction.Alias, true);
    }

    public name(): string {
        return "Pick Up";
    }

    public execute(_alias: string, _gameobjcects: GameObject[]): ActionResult | undefined {
        return undefined;
    }
}
