import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { Action } from "../../game-base/actions/Action";
import { Simple, SimpleAction } from "../../game-base/actions/SimpleAction";
import { Room } from "../../game-base/gameObjects/Room";
import { gameService } from "../../global";
import { FlashbackRoom2 } from "./2-Flashback";

/**
 * Implemention of the startup room
 *
 * @remarks Used as the first room for new player sessions.
 */
export class StartupRoom extends Room implements Simple {
    /** Alias of this room */
    public static readonly Alias: string = "startup";

    /**
     * Create a new instance of this room
     */
    public constructor() {
        super(StartupRoom.Alias);
    }

    /**
     * @inheritdoc
     */
    public name(): string {
        return "The Locked Rooms; The Final Countdown";
    }

    /**
     * @inheritdoc
     */
    public images(): string[] {
        return ["Title"];
    }

    /**
     * @inheritdoc
     */
    public actions(): Action[] {
        return [new SimpleAction("start-game", "Start Game")];
    }

    /**
     * @inheritdoc
     */
    public examine(): ActionResult | undefined {
        return new TextActionResult(["Je wordt wakker in een onbekende, vervallen kamer. De muren fluisteren geheimen, de klok tikt onverbiddelijk door. Voor je liggen gesloten deuren, elk met een nieuwe uitdaging. Los puzzels op, ontrafel verborgen boodschappen en ontdek waarom je hier bent. Maar wees gewaarschuwd… niet elke keuze leidt naar de uitgang. "]);
    }

    /**
     * @inheritdoc
     */
    public simple(alias: string): ActionResult | undefined {
        if (alias === "start-game") {
            // TODO: Change this to the actual first room of the game
<<<<<<< HEAD
            const room: Room = new Flashback9Room();
=======
            const room: Room = new FlashbackRoom2();
>>>>>>> 611a7a02d6048d3c1d094a7b8b769a114e09b0d6

            // Set the current room to the startup room
            gameService.getPlayerSession().currentRoom = room.alias;

            return room.examine();
        }

        return undefined;
    }
}
