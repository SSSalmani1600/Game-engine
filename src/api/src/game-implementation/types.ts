/**
 * Represents all data that should be stored for a player
 *
 * @remarks Can only contain JSON data types
 */
export type PlayerSession = {
    penPicked: unknown;
    /** Alias of the room the player is in */
    currentRoom: string;
    /** List of game object aliases the player owns */
    inventory: string[];
    knowsAboutcontract: boolean;
    contractPicked: boolean;
    penPicked: boolean;
    knowsAboutPen: boolean;
    signedContract: boolean;
    nextRoomType: string;
    knowsAboutTV: boolean;
    doorOpen: boolean;
    nextRoom: boolean;
    knowsAboutcontract: boolean;
    contractPicked: boolean;
    knowsAboutPen: boolean;
    signedContract: boolean;
    nextRoomType: string;
    tvaan: boolean;
    tvOff: boolean;
    previousRoom: string;
};
