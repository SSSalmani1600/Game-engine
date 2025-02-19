import { Action } from "../../game-base/actions/Action";
import { GameObject } from "../../game-base/gameObjects/GameObject";
import { ActionResult } from "../../game-base/actionResults/ActionResult";


export abstract class Open {
    public abstract open(): ActionResult | undefined;
}

export class OpenActions extends Action {
    public static readonly Alias: string = "Open";
    public constructor() {
        super(OpenActions.Alias, true);
    }
    public name(): string {
        return "Open";
    }
    public execute(_alias: string, _gameobjcects: GameObject[]): ActionResult | undefined {
        return undefined;
    }
}
