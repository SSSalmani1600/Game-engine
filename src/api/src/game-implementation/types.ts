/**
 * Represents all data that should be stored for a player
 *
 * @remarks Can only contain JSON data types
 */
export type PlayerSession = {
    completedJokerPuzzle: unknown;
    knowsAboutdoor: boolean;
    completedMultiSelect: boolean;
    someCondition: unknown;
    puzzleCompleted: boolean;
    hasCompletedAllPuzzles: unknown;
    penPicked: boolean;
    /** Alias of the room the player is in */
    currentRoom: string;
    /** List of game object aliases the player owns */
    inventory: string[];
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
    Flashback9Done: boolean;
    penPuzzel: boolean;
    viewedWall: boolean;
    searchingHint: boolean;
    penPicked_2: boolean;
    woordPuzzelklaar: boolean;
    knowsAboutBoard: boolean;
    Flashback7Done: boolean;
    Flashback7ChangePic: boolean;
    RekensomSolved: boolean;
};
