import { BaseGameService } from "../../game-base/services/BaseGameService";
import { GameObject } from "../../game-base/gameObjects/GameObject";
import { StartupRoom } from "../rooms/StartupRoom";
import { Flashback9Room } from "../rooms/Flashbackroom9"; // Zorg ervoor dat het juiste pad wordt gebruikt!
import { PlayerSession } from "../types";

/**
 * Implementation of the game service used to operate the game engine
 */
export class GameService extends BaseGameService<PlayerSession> {
    /**
     * Create a new instance of the game service
     */
    public constructor() {
        super("game");

        // Rooms
        this.registerGameObject(StartupRoom);
        this.registerGameObject(Flashback9Room); // Registratie van Flashback9Room

        console.log("GameService gestart. Geregistreerde kamers:", [
            StartupRoom.Alias,
            Flashback9Room.Alias
        ]);
    }

    /**
     * @inheritdoc
     */
    public createNewPlayerSession(): PlayerSession {
        console.log("Nieuwe speler sessie gestart in Flashback9Room."); // Debugging
        return {
            currentRoom: Flashback9Room.Alias, // Start direct in Flashback9Room
            inventory: [],
        };
    }

    /**
     * Get the contents of the player inventory as a list of game objects instances
     *
     * @returns List of game object instances. Can be empty when no game objects were found.
     */
    public getGameObjectsFromInventory(): GameObject[] {
        return this.getGameObjectsByAliases(this.getPlayerSession().inventory);
    }
}
