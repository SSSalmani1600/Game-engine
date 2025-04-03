import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { Action } from "../../game-base/actions/Action";
import { ExamineAction } from "../../game-base/actions/ExamineAction";
import { Simple, SimpleAction } from "../../game-base/actions/SimpleAction";
import { TalkAction } from "../../game-base/actions/TalkAction";
import { GameObject } from "../../game-base/gameObjects/GameObject";
import { Room } from "../../game-base/gameObjects/Room";
import { gameService } from "../../global";
import { MysteriousMan } from "../characters/MysteriousMan";
import { PlayerSession } from "../types";
import { RekensomRoom } from "./RekensomRoom8";
export class Flashback7Room extends Room implements Simple {
    public static readonly Alias: string = "Flashback7";
    public constructor() {
        super(Flashback7Room.Alias);
    }

    public name(): string {
        return "Flashback7";
    }

    public images(): string[] {
        let image: string[] = ["Flashback7"];

        if (gameService.getPlayerSession().Flashback7ChangePic) {
            image = ["Flashback7-2"];
        }

        return image;
    }

    public examine(): ActionResult | undefined {
        return new TextActionResult([
            `De geur van koude lucht en papier vulde de bank, terwijl ik daar stond, mijn hart bonzend in mijn borst. Stapels brieven lagen voor me—onbetaalde rekeningen, dreigende waarschuwingen. Mijn handen trilden. Wat nu?\n
            Uit mijn ooghoek zag ik iemand staan, een man in een donkere capuchon. Hij keek niet naar de brieven, maar naar mij. Zijn blik drukte zwaar op mijn schouders.\n
            Plots voelde ik een hand op mijn schouder. Mijn adem stokte. Langzaam draaide ik me om.`,
        ]);
    }

    public objects(): GameObject[] {
        return [
            new MysteriousMan(),
        ];
    }

    public actions(): Action[] {
        const playerSession: PlayerSession = gameService.getPlayerSession();

        const actions: Action[] = [
            new ExamineAction(),
            new TalkAction(),
        ];

        if (playerSession.Flashback7Done) {
            actions.push(new SimpleAction("RekensomRoom", "Volgende kamer"));
        }
        return actions;
    }

    public simple(alias: string): ActionResult | undefined {
        if (alias === "RekensomRoom") {
            const room: Room = new RekensomRoom();

            gameService.getPlayerSession().currentRoom = room.alias;

            return room.examine();
        }
        return undefined;
    }
}
