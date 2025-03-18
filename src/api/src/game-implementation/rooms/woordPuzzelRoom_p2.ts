import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { Action } from "../../game-base/actions/Action";
import { ExamineAction } from "../../game-base/actions/ExamineAction";
import { Room } from "../../game-base/gameObjects/Room";

/**
 * Implemention of the startup room
 *
 * @remarks Used as the first room for new player sessions.
 */
export class WoordPuzzelRoom extends Room {
    /** Alias of this room */
    public static readonly Alias: string = "woordPuzzel";

    /**
     * Create a new instance of this room
     */
    public constructor() {
        super(WoordPuzzelRoom.Alias);
    }

    /**
     * @inheritdoc
     */
    public name(): string {
        return "WoordPuzzelRoom";
    }

    /**
     * @inheritdoc
     */
    public images(): string[] {
        return ["woordPuzzel-1"];
    }

    /**
     * @inheritdoc
     */
    public actions(): Action[] {
        return [new ExamineAction()];
    }

    /**
     * @inheritdoc
     */
    public examine(): ActionResult | undefined {
        return new TextActionResult(["Je wordt wakker in een onbekende, vervallen kamer. De muren fluisteren geheimen, de klok tikt onverbiddelijk door. Voor je liggen gesloten deuren, elk met een nieuwe uitdaging. Los puzzels op, ontrafel verborgen boodschappen en ontdek waarom je hier bent. Maar wees gewaarschuwd… niet elke keuze leidt naar de uitgang. "]);
    }
}
