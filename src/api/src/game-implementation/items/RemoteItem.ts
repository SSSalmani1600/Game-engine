import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { Open } from "../actions/OpenAction";
import { nextRoom } from "../actions/NextRoomAction";
import { Item } from "../../game-base/gameObjects/Item";
import { gameService } from "../../global";
import { PlayerSession } from "../types";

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

    private turnOffTV(): ActionResult {
        const playerSession: PlayerSession = gameService.getPlayerSession();

        if (!playerSession.knowsAboutTV) {
            return new TextActionResult(["De tv is al uit."]);
        }

        playerSession.knowsAboutTV = false;

        return this.moveToNextRoom();
    }

    private moveToNextRoom(): ActionResult {
        const playerSession: PlayerSession = gameService.getPlayerSession();

        playerSession.previousRoom = playerSession.currentRoom;

        playerSession.currentRoom = "Flashback7";

        return new TextActionResult([
            `De geur van koude lucht en papier vulde de bank, terwijl ik daar stond, mijn hart bonzend in mijn borst. Stapels brieven lagen voor me—onbetaalde rekeningen, dreigende waarschuwingen. Mijn handen trilden. Wat nu?
        Uit mijn ooghoek zag ik iemand staan, een man in een donkere capuchon. Hij keek niet naar de brieven, maar naar mij. Zijn blik drukte zwaar op mijn schouders.
        Plots voelde ik een hand op mijn schouder. Mijn adem stokte. Langzaam draaide ik me om.`,
        ]);
    }
}
