import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { Item } from "../../game-base/gameObjects/Item";
import { Examine } from "../../game-base/actions/ExamineAction";
import { gameService } from "../../global";

export class BordItem extends Item implements Examine {
    public static readonly Alias: string = "BordItem";

    public constructor() {
        super(BordItem.Alias);
    }

    public name(): string {
        return "Bord";
    }

    public examine(): ActionResult | undefined {
        gameService.getPlayerSession().knowsAboutBoard = true;
        return new TextActionResult([
            `
            Een groot bord met een rekensom erop.
            Wat is 203 + 234?
            `,
        ]);
    }
}
