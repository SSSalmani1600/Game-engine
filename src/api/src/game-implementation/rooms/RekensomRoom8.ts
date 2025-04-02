import { ActionResult } from "../../game-base/actionResults/ActionResult";
import { TextActionResult } from "../../game-base/actionResults/TextActionResult";
import { Action } from "../../game-base/actions/Action";
import { ExamineAction } from "../../game-base/actions/ExamineAction";
import { Simple, SimpleAction } from "../../game-base/actions/SimpleAction";
// import { TalkAction } from "../../game-base/actions/TalkAction";
import { GameObject } from "../../game-base/gameObjects/GameObject";
import { Room } from "../../game-base/gameObjects/Room";
import { gameService } from "../../global";
import { OpenAction } from "../actions/OpenAction";
// import { Rekenbord } from "../characters/RekenBord";
import { BordItem } from "../items/BordItem";
import { KeypadItem } from "../items/KeypadItem";
import { PlayerSession } from "../types";
import { Flashback9Room } from "./Flashbackroom9";

export class RekensomRoom extends Room implements Simple {
    public static readonly Alias: string = "RekensomRoom";

    public constructor() {
        super(RekensomRoom.Alias);
    }

    public name(): string {
        return "RekensomRoom";
    }

    public images(): string[] {
        let result: string[] = ["rekensomroom"];

        if (gameService.getPlayerSession().knowsAboutBoard) {
            result = ["rekensom-board"];
        }
        return result;
    }

    public objects(): GameObject[] {
        return [
            new BordItem(),
            new KeypadItem(),
            // new Rekenbord(),
        ];
    }

    public solvePuzzle(code: string): boolean {
        const playerSession: PlayerSession = gameService.getPlayerSession();
        const somAntwoord: PlayerSession = playerSession.somAntwoord;
console.log("somAntwoord", somAntwoord);
        return false;
    }

    public actions(): Action[] {
        const playerSession: PlayerSession = gameService.getPlayerSession();

        const actions: Action[] = [
            new ExamineAction(),
            // new TalkAction(),
            new OpenAction(),
            new SimpleAction("checkanswer", "check answer"),
        ];

        if (playerSession.RekensomSolved) {
            actions.push(new SimpleAction("RekensomRoom", "next room"));
        }
        return actions;
    }

    public examine(): ActionResult | undefined {
        return new TextActionResult([
            `
            Je stapt de kamer binnen en voelt meteen een beklemmende stilte.
            De muren zijn kaal, op een groot bord in het midden na.
            Daarop staat een rekensom, in dikke, zwarte cijfers geschreven.
            Een zwak schijnend licht verlicht de kamer, net genoeg om de som duidelijk te zien.
            `,
        ]);
    }

    public simple(alias: string): ActionResult | undefined {
        if (alias === "RekensomRoom") {
            const room: Room = new Flashback9Room();

            gameService.getPlayerSession().currentRoom = room.alias;

            return room.examine();
        }

        if (alias === "checkanswer") {
            const playerSession: PlayerSession = gameService.getPlayerSession();

            if (this.solvePuzzle(code)) {
                playerSession.RekensomSolved = true;
                return new TextActionResult([
                    "Dat klopt! Goed gedaan!",
                    "De deur naar de volgende kamer is nu open.",
                ]);
            }
            else {
                return new TextActionResult([
                    "Dat is niet het juiste antwoord. Probeer het opnieuw.",
                ]);
            }
        }

        return undefined;
    }
}
