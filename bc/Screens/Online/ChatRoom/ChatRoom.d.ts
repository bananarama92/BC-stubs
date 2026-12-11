/**
 * An enum for the options for chat room spaces
 * @satisfies {Record<ChatRoomSpaceLabel, ServerChatRoomSpace>}
 */
declare const ChatRoomSpaceType: {
    readonly MIXED: "X";
    readonly FEMALE_ONLY: "";
    readonly MALE_ONLY: "M";
    readonly ASYLUM: "Asylum";
};
/** @type {Record<ChatRoomVisibilityModeLabel, ServerChatRoomRole[]>} */
declare const ChatRoomVisibilityMode: Record<ChatRoomVisibilityModeLabel, ServerChatRoomRole[]>;
/** @type {Record<ChatRoomAccessModeLabel, ServerChatRoomRole[]>} */
declare const ChatRoomAccessMode: Record<ChatRoomAccessModeLabel, ServerChatRoomRole[]>;
/**
 * The chat room screen background
 *
 * It shall never be set, as doing so will break the code actually checking for the room data's background.
 */
declare var ChatRoomBackground: string;
/**
 * The data for the current chatroom, as recieved from the server.
 * @type {null | ServerChatRoomData}
 */
declare var ChatRoomData: null | ServerChatRoomData;
/**
 * The list of chatroom characters.
 * This is unpacked characters from the data recieved from the server in {@link ChatRoomData.Character}.
 * @type {OnlineCharacter[]}
 */
declare var ChatRoomCharacter: OnlineCharacter[];
declare var ChatRoomJustEntered: boolean;
/** @type {ChatRoomChatLogEntry[]} */
declare var ChatRoomChatLog: ChatRoomChatLogEntry[];
declare var ChatRoomLastMessage: string[];
declare var ChatRoomLastMessageIndex: number;
/** @type {number} */
declare var ChatRoomTargetMemberNumber: number;
/** @type {ChatRoomOwnershipEvent | null} */
declare var ChatRoomOwnershipOption: ChatRoomOwnershipEvent | null;
/** @type {ChatRoomLovershipEvent | null} */
declare var ChatRoomLovershipOption: ChatRoomLovershipEvent | null;
declare var ChatRoomMoneyForOwner: number;
/** @type {number[]} */
declare var ChatRoomQuestGiven: number[];
declare var ChatRoomHelpSeen: boolean;
declare var ChatRoomAllowCharacterUpdate: boolean;
declare var ChatRoomStruggleAssistBonus: number;
declare var ChatRoomStruggleAssistTimer: number;
/** @type {StruggleOnlineData | null} */
declare var ChatRoomStruggleData: StruggleOnlineData | null;
/**
 * The timer started when a slowed player attempts to leave
 * @type {number}
 */
declare var ChatRoomSlowtimer: number;
/**
 * Whether someone attempted to stop the player in the middle of a slow-leave
 * @type {boolean}
 */
declare var ChatRoomSlowStop: boolean;
/**
 * Default position of the entire chat panel
 * @type {RectTuple}
 */
declare var ChatRoomDivRect: RectTuple;
/**
 * The last approximate height (_i.e._ {@link HTMLElement.clientHeight} as opposed to {@link DOMRect.height}) of the `InputChat` element.
 * @type {number}
 */
declare let ChatRoomDivInputPrevHeight: number;
declare var ChatRoomChatHidden: boolean;
/**
 * The chatroom characters that were drawn in the last frame.
 * Used for limiting the "fov". Characters come from {@link ChatRoomCharacter}
 * @type {OnlineCharacter[]}
 */
declare var ChatRoomCharacterDrawlist: OnlineCharacter[];
/**
 * If non-empty, ChatRoomCharacterDrawlist will be filtered (after immersion removals) to only include the player and these character(s).
 * Used for the /focus command. List will be automatically removed if characters are removed from the room.
 * @type {Character[]}
 */
declare var ChatRoomDrawFocusList: Character[];
/**
 * The list of characters currently impacted (not drawn) by sensory deprivation in the chat room
 * Used as a check for whether to apply further sense dep effects to a given character (i.e. name removal, message, hiding, etc). Characters from {@link ChatRoomCharacter}
 * @type {Character[]}
 */
declare var ChatRoomImpactedBySenseDep: Character[];
/**
 * Whether sensory deprivation is selective; when so, only characters listed in {@link ChatRoomImpactedBySenseDep} are affected.
 * @type {boolean}
 */
declare var ChatRoomSenseDepBypass: boolean;
declare var ChatRoomGetUpTimer: number;
/**
 * The complete data to update a recreated room with once the creation is successful
 * @type {ChatRoomSettings | null}
 */
declare var ChatRoomNewRoomToUpdate: ChatRoomSettings | null;
declare var ChatRoomNewRoomToUpdateTimer: number;
/**
 * The list of MemberNumbers whose characters we're holding the leash of
 * @type {number[]}
 */
declare var ChatRoomLeashList: number[];
/**
 * The MemberNumber of the character holding our leash
 * @type {number|null}
 */
declare var ChatRoomLeashPlayer: number | null;
/**
 * The room name to join when being leashed
 * @deprecated
 * @type {never}
 */
declare var ChatRoomJoinLeash: never;
declare var ChatRoomCustomized: boolean;
/** @satisfies {Record<string, ChatRoomCustomizationType>} */
declare const ChatRoomCustomization: Readonly<{
    Never: 0;
    DisabledByDefault: 1;
    EnabledByDefault: 2;
    Always: 3;
}>;
/**
 * The list of chat room views
 * @type {Record<string, ChatRoomView>}
 */
declare var ChatRoomViews: Record<string, ChatRoomView>;
/**
 * The active chat room view
 * @type {ChatRoomView | null}
 */
declare var ChatRoomActiveView: ChatRoomView | null;
/**
 * Chances of a chat message popping up reminding you of some stimulation.
 *
 * @type {Record<StimulationAction, StimulationEvent>}
 */
declare const ChatRoomStimulationEvents: Record<StimulationAction, StimulationEvent>;
declare const ChatRoomArousalMsg_Chance: {
    Kneel: number;
    Walk: number;
    StruggleFail: number;
    StruggleAction: number;
    Gag: number;
};
declare const ChatRoomArousalMsg_ChanceScaling: {
    Kneel: number;
    Walk: number;
    StruggleFail: number;
    StruggleAction: number;
    Gag: number;
};
declare const ChatRoomArousalMsg_ChanceVibeMod: {
    Kneel: number;
    Walk: number;
    StruggleFail: number;
    StruggleAction: number;
    Gag: number;
};
declare const ChatRoomArousalMsg_ChanceInflationMod: {
    Kneel: number;
    Walk: number;
    StruggleFail: number;
    StruggleAction: number;
    Gag: number;
};
declare const ChatRoomArousalMsg_ChanceGagMod: {
    Kneel: number;
    Walk: number;
    StruggleFail: number;
    StruggleAction: number;
    Gag: number;
};
/**
 * An enum for the icon visibility state
 * @satisfies {Record<"SHOW_ALL" | "NO_ICONS" | "NO_AROUSAL_BAR" | "NO_NAME", number>}
 */
declare const ChatRoomHideIconStateType: {
    readonly SHOW_ALL: 0;
    readonly NO_ICONS: 1;
    readonly NO_AROUSAL_BAR: 2;
    readonly NO_NAME: 3;
};
/** @type {0 | 1 | 2 | 3} */
declare var ChatRoomHideIconState: 0 | 1 | 2 | 3;
/**
 * The list of buttons in the top-right
 * @type {ChatRoomMenuButton[]}
 */
declare var ChatRoomMenuButtons: ChatRoomMenuButton[];
/**
 * A stringified, `\0`-joined list of menu button names. Used for determining whether the top menubar needs to be refreshed.
 * @type {string}
 */
declare let ChatRoomTopMenuBuiltSig: string;
declare const ChatRoomFontSizes: {
    Small: number;
    Medium: number;
    Large: number;
};
declare let ChatRoomFontSize: number;
/** Sets whether an add/remove for one list automatically triggers an add/remove for another list */
declare const ChatRoomListOperationTriggers: () => {
    list: number[];
    adding: boolean;
    triggers: {
        list: number[];
        add: boolean;
    }[];
}[];
/**
 * Chat room resize manager object: Handles resize events for the chat log.
 * @constant
 * The chat room resize manager object. Contains the functions and properties required to handle
 *     resize events.
 */
declare let ChatRoomResizeManager: {
    atStart: boolean;
    /** @type {null | number} */
    timer: null | number;
    timeOut: number;
    ChatRoomScrollPercentage: number;
    ChatLogScrolledToEnd: boolean;
    ChatRoomResizeEvent: () => void;
    ChatRoomResizeEventsEnd: () => void;
};
/**
 * Update the active view based on the room state
 */
declare function ChatRoomRefreshActiveView(): void;
/**
 * Activates the chat room view with the passed name
 * @param {"Character" | "Map"} viewName - The name of the view to activate
 * @returns {void}
 */
declare function ChatRoomActivateView(viewName: "Character" | "Map"): void;
/**
 * Indicates if the chat room view with the passed name is active or not
 * @param {keyof typeof ChatRoomViews} viewName - The name of the view to check
 * @returns {boolean} - TRUE if the chat room character view is active, false if not
 */
declare function ChatRoomIsViewActive(viewName: keyof typeof ChatRoomViews): boolean;
/**
 * Checks if the player can add the current character to her whitelist.
 * @param {Character | null} [C] - The character to check
 * @returns {boolean} - TRUE if the current character is not in the player's whitelist nor blacklist.
 */
declare function ChatRoomCanAddWhiteList(C?: Character | null): boolean;
/**
 * Checks if the player can add the current character to her blacklist.
 * @param {Character | null} [C] - The character to check
 * @returns {boolean} - TRUE if the current character is not in the player's whitelist nor blacklist.
 */
declare function ChatRoomCanAddBlackList(C?: Character | null): boolean;
/**
 * Checks if the player can remove the current character from her whitelist.
 * @param {Character | null} [C] - The character to check
 * @returns {boolean} - TRUE if the current character is in the player's whitelist, but not her blacklist.
 */
declare function ChatRoomCanRemoveWhiteList(C?: Character | null): boolean;
/**
 * Checks if the player can remove the current character from her blacklist.
 * @param {Character | null} [C] - The character to check
 * @returns {boolean} - TRUE if the current character is in the player's blacklist, but not her whitelist.
 */
declare function ChatRoomCanRemoveBlackList(C?: Character | null): boolean;
/**
 * Checks if the player can add the current character to her friendlist
 * @param {Character | null} [C] - The character to check
 * @returns {boolean} - TRUE if the current character is not in the player's friendlist yet.
 */
declare function ChatRoomCanAddFriend(C?: Character | null): boolean;
/**
 * Checks if the player can remove the current character from her friendlist.
 * @param {Character | null} [C] - The character to check
 * @returns {boolean} - TRUE if the current character is in the player's friendlist.
 */
declare function ChatRoomCanRemoveFriend(C?: Character | null): boolean;
/**
 * Checks if the player can add the current character to her ghostlist
 * @param {Character | null} [C] - The character to check
 * @returns {boolean} - TRUE if the current character is not in the player's ghostlist yet.
 */
declare function ChatRoomCanAddGhost(C?: Character | null): boolean;
/**
 * Checks if the player can remove the current character from her ghostlist.
 * @param {Character | null} [C] - The character to check
 * @returns {boolean} - TRUE if the current character is in the player's ghostlist.
 */
declare function ChatRoomCanRemoveGhost(C?: Character | null): boolean;
/**
 * Checks if the player can change the current character's clothes
 * @returns {boolean} - TRUE if the player can change the character's clothes and is allowed to.
 */
declare function DialogCanChangeClothes(): boolean;
/**
 * Checks if the specified owner option is available.
 * @param {ChatRoomOwnershipEvent} Option - The option to check for availability
 * @returns {boolean} - TRUE if the current ownership option is the specified one.
 */
declare function ChatRoomOwnershipOptionIs(Option: ChatRoomOwnershipEvent): boolean;
/**
 * Checks if the specified lover option is available.
 * @param {ChatRoomLovershipEvent} Option - The option to check for availability
 * @returns {boolean} - TRUE if the current lover option is the specified one.
 */
declare function ChatRoomLovershipOptionIs(Option: ChatRoomLovershipEvent): boolean;
/**
 * Checks if the player can take a drink from the current character's tray.
 * @returns {boolean} - TRUE if the current character is wearing a drinks tray and the player can interact.
 */
declare function ChatRoomCanTakeDrink(): boolean;
/**
 * Checks if the current character is owned by the player.
 * @returns {boolean} - TRUE if the current character is owned by the player.
 */
declare function ChatRoomIsCollaredByPlayer(): boolean;
/**
 * Checks if the current character is owned by the player. (Including trial)
 * @returns {boolean} - TRUE if the current character is owned by the player.
 */
declare function ChatRoomIsOwnedByPlayer(): boolean;
/**
 * Checks if the current character is wearing any collar.
 * @returns {boolean} - TRUE if the current character is owned by the player.
 */
declare function ChatRoomIsWearingCollar(): boolean;
/**
 * Checks if the current character is lover of the player.
 * @returns {boolean} - TRUE if the current character is lover of the player.
 */
declare function ChatRoomIsLoverOfPlayer(): boolean;
/**
 * Checks if the current character can serve drinks.
 * @returns {boolean} - TRUE if the character is a maid and is free.
 */
declare function ChatRoomCanServeDrink(): boolean;
/**
 * Checks if the player can give a money envelope to her owner
 * @returns {boolean} - TRUE if the current character is the owner of the player, and the player has the envelope
 */
declare function ChatRoomCanGiveMoneyForOwner(): boolean;
/**
 * Checks if a given character is a chatroom admin.
 * @param {OnlineCharacter | number} C - The character to check
 * @returns {boolean} - TRUE if the character is an admin of the current chatroom.
 */
declare function ChatRoomCharacterIsAdmin(C: OnlineCharacter | number): boolean;
/**
 * Checks if the player is a chatroom admin.
 * @returns {boolean} - TRUE if the player is an admin of the current chatroom.
 */
declare function ChatRoomPlayerIsAdmin(): boolean;
/**
 * Checks if the current character is an admin of the chatroom.
 * @returns {boolean} - TRUE if the current character is an admin.
 */
declare function ChatRoomCurrentCharacterIsAdmin(): boolean;
/**
 * Checks if a given character is in the chatroom whitelist.
 * @param {OnlineCharacter | number} C - The character to check
 * @returns {boolean} - TRUE if the character is in the chatroom whitelist.
 */
declare function ChatRoomCharacterIsWhitelisted(C: OnlineCharacter | number): boolean;
/**
 * Checks if the current character is in the chatroom whitelist.
 * @returns {boolean} - TRUE if the current character is in the chatroom whitelist.
 */
declare function ChatRoomCurrentCharacterIsWhitelisted(): boolean;
/**
 * Checks if the player is currently in focus mode (non-empty {@link ChatRoomDrawFocusList})
 * @returns {boolean} - TRUE if the player is in focus mode
 */
declare function ChatRoomPlayerIsInDrawFocus(): boolean;
/**
 * Checks if the character is in the player's focuslist (/focus).
 * @param {Character} C - The character to check
 * @returns {boolean} - TRUE if the character is in the player's focuslist.
 */
declare function ChatRoomCharacterIsInFocusList(C: Character): boolean;
/**
 * Checks if the current character is in the player's focuslist (/focus).
 * @returns {boolean} - TRUE if the current character is in the player's focuslist.
 */
declare function ChatRoomCurrentCharacterInDrawFocusList(): boolean;
/**
 * Checks if the room allows the photograph feature to be used.
 * @returns {boolean} - TRUE if the player can take a photo.
 */
declare function DialogCanTakePhotos(): boolean;
/**
 * Checks if the current character has a lucky wheel to spin
 * @returns {boolean} - TRUE if the player can take a photo.
 */
declare function ChatRoomCanStartWheelFortune(): boolean;
/**
 * Starts the current character lucky wheel
 * @returns {void} - Nothing
 */
declare function ChatRoomStartWheelFortune(): void;
/**
 * If the player is owner and wearing a wheel of fortune, she can force her sub to spin it
 * @returns {boolean} - TRUE if the player can take a photo.
 */
declare function ChatRoomCanForceWheelFortune(): boolean;
/**
 * Checks if the player can start searching a player
 * @returns {boolean} - Returns TRUE if the player can start searching a player
 */
declare function ChatRoomCanTakeSuitcase(): boolean;
/**
 * Checks if the player can start searching a player
 * @returns {boolean} - Returns TRUE if the player can start searching a player
 */
declare function ChatRoomCanTakeSuitcaseOpened(): boolean;
/**
 * Checks if the player carries a bounty
 * @param {Character} C - The character to search
 * @returns {boolean} - Returns TRUE if the player can start searching a player
 */
declare function ChatRoomCarryingBounty(C: Character): boolean;
/**
 * Checks if the player carries an opened bounty
 * @param {Character} C - The character to search
 * @returns {boolean} - Returns TRUE if the player can start searching a player
 */
declare function ChatRoomCarryingBountyOpened(C: Character): boolean;
/**
 * Checks if the player can start searching a player but the player is unbound
 * @returns {boolean} - Returns TRUE if the player can start searching a player
 */
declare function ChatRoomCantTakeSuitcase(): boolean;
/**
 * Checks if the player can start searching a player but the player is unbound
 * @returns {boolean} - Returns TRUE if the player can start searching a player
 */
declare function ChatRoomCantTakeSuitcaseOpened(): boolean;
/**
 * Attempts to take the suitcase from the current player
 * @returns {void}
 */
declare function ChatRoomTryToTakeSuitcase(): void;
/**
 * Receives money from the suitcase
 * @returns {void}
 */
declare function ChatRoomReceiveSuitcaseMoney(): void;
/**
 *
 * Handler for hidden suitcase message
 * @param {OnlineCharacter} character
 * @returns {void}
 */
declare function ChatRoomTakeSuitcase(character: OnlineCharacter): void;
/**
 * Checks if the player can give the target character her high security keys.
 * @returns {boolean} - TRUE if the player can interact and is allowed to interact with the current character.
 */
declare function ChatRoomCanGiveHighSecurityKeys(): boolean;
/**
 * Checks if the player can give the target character her high security keys, while also removing the ones from her
 * possession
 * @returns {boolean} - TRUE if the player can interact and is allowed to interact with the current character.
 */
declare function ChatRoomCanGiveHighSecurityKeysAll(): boolean;
/**
 * Give the current character access to the player's high security keys.
 * @returns {void}
 */
declare function ChatRoomGiveHighSecurityKeys(): void;
declare function ChatRoomGiveHighSecurityKeysAll(): void;
/**
 * Checks if the player can help the current character by giving them a lockpick
 * @returns {boolean} - TRUE if the player can interact and is allowed to interact with the current character.
 */
declare function ChatRoomCanGiveLockpicks(): boolean;
/**
 * Checks if the player can help the current character by giving her lockpicks
 * @param {Character | null} [C] - The character to check
 * @returns {boolean} - TRUE if the player can interact and is allowed to interact with the current character.
 */
declare function ChatRoomCanAssistStruggle(C?: Character | null): boolean;
/**
 * Checks if the character options menu is available.
 * @returns {boolean} - Whether or not the player can interact with the target character
 */
declare function DialogCanPerformCharacterAction(): boolean;
/**
 * Returns TRUE if the player can enter in whisper mode with the currently focused character
 * @returns {boolean} - TRUE is whipser can be started
 */
declare function ChatRoomCanStartWhisper(): boolean;
/**
 * Enters whisper mode with the current character
 * @returns {void} - Nothing
 */
declare function ChatRoomStartWhisper(): void;
/**
 * Returns TRUE if the player can leave whisper mode with the currently focused character
 * @returns {boolean} - TRUE is whipser can exited
 */
declare function ChatRoomCanStopWhisper(): boolean;
/**
 * Leaves whisper mode
 * @returns {void} - Nothing
 */
declare function ChatRoomStopWhisper(): void;
/**
 * Checks if the target character can be helped back on her feet. This is different than CurrentCharacter.CanKneel()
 * because it listens for the current active pose and removes certain checks that are not required for someone else to
 * help a person kneel down.
 * @param {Character | null} [C] - The character to check
 * @returns {boolean} - Whether or not the target character can stand
 */
declare function ChatRoomCanAssistStand(C?: Character | null): boolean;
/**
 * Checks if the target character can be helped down on her knees. This is different than CurrentCharacter.CanKneel()
 * because it listens for the current active pose and removes certain checks that are not required for someone else to
 * help a person kneel down.
 * @param {Character | null} [C] - The character to check
 * @returns {boolean} - Whether or not the target character can kneel
 */
declare function ChatRoomCanAssistKneel(C?: Character | null): boolean;
/**
 * Checks if the player character is kneeling and can stand up.
 * Will return true if there are any available transitions from {@link PoseAllKneeling} to {@link PoseAllStanding}.
 * @deprecated
 * @returns {boolean} - Whether or not the player character can stand
 */
declare function ChatRoomCanAttemptStand(): boolean;
/**
 * Checks if the player character is standing and can kneel down.
 * Will return true if there are any available transitions from {@link PoseAllStanding} to {@link PoseAllKneeling}.
 * @deprecated
 * @returns {boolean} - Whether or not the player character can stand
 */
declare function ChatRoomCanAttemptKneel(): boolean;
/**
 * Checks if the player can stop the current character from leaving.
 * @param {Character | null} [C] - The character to check
 * @returns {boolean} - TRUE if the current character is slowed down and can be interacted with.
 */
declare function ChatRoomCanStopSlowPlayer(C?: Character | null): boolean;
/**
 * Checks if the player can interrupt another character from struggling.
 * @param {Character | null} [C] - The character to check
 * @returns {boolean} - TRUE if the player can do it
 */
declare function ChatRoomCanInterruptOnlineStruggle(C?: Character | null): boolean;
/**
 * Checks if the player can grab the targeted player's leash
 * @param {Character | null} [C] - The character to check
 * @returns {boolean} - TRUE if the player can interact and is allowed to interact with the current character.
 */
declare function ChatRoomCanHoldLeash(C?: Character | null): boolean;
/**
 * Checks if the player can let go of the targeted player's leash
 * @param {Character | null} [C] - The character to check
 * @returns {boolean} - TRUE if the player can interact and is allowed to interact with the current character.
 */
declare function ChatRoomCanStopHoldLeash(C?: Character | null): boolean;
/**
 * Checks if the given character is a valid leash target for the player
 * @param {Character} C - The character to search
 * @returns {boolean} - TRUE if the player can be leashed
 */
declare function ChatRoomCanBeLeashed(C: Character): boolean;
/**
 * Checks if the targeted player is a valid leash target for the source member number
 * @param {number} sourceMemberNumber - Member number of the source player
 * @param {Character} C - Target player
 * @returns {boolean} - TRUE if the player can be leashed
 */
declare function ChatRoomCanBeLeashedBy(sourceMemberNumber: number, C: Character): boolean;
/**
 * Checks if the player has waited long enough to be able to call the maids
 * @returns {boolean} - TRUE if the current character has been in the last chat room for more than 30 minutes
 */
declare function DialogCanCallMaids(): boolean;
/**
 * Checks if the player has waited long enough to be able to call the maids
 * @returns {boolean} - TRUE if the current character has been in the last chat room for more than 30 minutes
 */
declare function DialogCanCallMaidsPunishmentOn(): boolean;
/**
 * Checks if the player has waited long enough to be able to call the maids
 * @returns {boolean} - TRUE if the current character has been in the last chat room for more than 30 minutes
 */
declare function DialogCanCallMaidsPunishmentOff(): boolean;
/**
 * Namespace with functions for creating chat room separators.
 * @namespace
 */
declare var ChatRoomSep: {
    /**
     * The most recently created chat room separator
     * @type {null | HTMLDivElement}
     */
    ActiveElem: null | HTMLDivElement;
    /**
     * Click event listener for collapsing one or more chat room separators
     * @private
     * @type {(this: HTMLButtonElement, event: PointerEvent) => Promise<void>}
     */
    _ClickCollapse: (this: HTMLButtonElement, event: PointerEvent) => Promise<void>;
    /**
     * Click event listener for scrolling towards chat room seperator
     * @private
     * @type {(this: HTMLButtonElement, event: PointerEvent) => Promise<void>}
     */
    _ClickScrollUp: (this: HTMLButtonElement, event: PointerEvent) => Promise<void>;
    /**
     * Return a {@link HTMLElement.InnerHTML} representation of the passed button's room name
     * @private
     * @param {HTMLButtonElement} button
     * @returns {(string | HTMLElement)[]}
     */
    _GetDisplayName: (button: HTMLButtonElement) => (string | HTMLElement)[];
    /**
     * Create a dividing element serving as seperator for different chat rooms
     * @param {boolean} appendChat - Whether to assign {@link ChatRoomSep.ActiveElem} and append the returned `<div>` to the chat log
     * @returns {HTMLDivElement} - The created `<div>` element
     */
    Create: (appendChat?: boolean) => HTMLDivElement;
    /**
     * Return a {@link HTMLElement.innerHTML} representation of the separators room name
     * @param {HTMLDivElement} roomSep - The chat room separator
     * @returns {(string | HTMLElement)[]}
     */
    GetDisplayName: (roomSep: HTMLDivElement) => (string | HTMLElement)[];
    /**
     * Return whether the passed room separator is collapsed OR NOT
     * @param {HTMLDivElement} roomSep - The chat room separator
     * @returns {boolean}
     */
    IsCollapsed: (roomSep: HTMLDivElement) => boolean;
    /**
     * Uncollapse the passed room separator
     * @param {HTMLDivElement} roomSep - The chat room separator
     */
    Uncollapse: (roomSep: HTMLDivElement) => void;
    /**
     * Collapse the passed room separator
     * @param {HTMLDivElement} roomSep - The chat room separator
     */
    Collapse: (roomSep: HTMLDivElement) => void;
    /**
     * Set the room-specific of the currently active chat room separator
     * @param {HTMLDivElement} roomSep - The chat room separator
     * @param {Pick<ServerChatRoomData, "Name" | "Visibility" | "Space">} data - The data of the room
     */
    SetRoomData: (roomSep: HTMLDivElement, data: Pick<ServerChatRoomData, "Name" | "Visibility" | "Space">) => void;
    /** Update all the displayed room names based on the player's degree of sensory deprivation. */
    UpdateDisplayNames: () => void;
};
/**
 * Creates the chat room input elements.
 * @returns {HTMLDivElement}
 */
declare function ChatRoomCreateElement(): HTMLDivElement;
/** Hide the UI elements of the chatroom screen */
declare function ChatRoomShowElements(): void;
/** Show the UI elements of the chatroom screen */
declare function ChatRoomHideElements(): void;
/**
 * Construct and return a metadata-containing element with the time and member number
 * @param {string} time
 * @param {null | number | string} [sender]
 * @returns {HTMLDivElement}
 */
declare function ChatRoomGetMetadataElem(time: string, sender?: null | number | string): HTMLDivElement;
/**
 * Append an element to the chatroom's chat log, scroll it down and restore focus
 * @param {HTMLElement} div
 */
declare function ChatRoomAppendChat(div: HTMLElement): void;
/**
 * Loads the chat room screen by displaying the proper inputs.
 * @type {ScreenLoadHandler}
 */
declare function ChatRoomLoad(): Promise<void>;
/**
 * Removes all elements that can be open in the chat room
 */
declare function ChatRoomClearAllElements(): void;
/**
 * Starts the chatroom selection screen.
 * @deprecated Use {@link ChatSearchStart}
 * @template {ModuleType} T
 * @param {ServerChatRoomSpace} Space - Name of the chatroom space
 * @param {ServerChatRoomGame} Game - Name of the chatroom game to play
 * @param {ModuleScreens[T] | null} LeaveRoom - Name of the room to go back to when exiting chatsearch.
 * @param {T | null} LeaveSpace - Name of the space to go back to when exiting chatsearch.
 * @param {string} Background - Name of the background to use in chatsearch.
 * @param {BackgroundTag[]} BackgroundTagList - List of available backgrounds in the chatroom space.
 * @returns {void} - Nothing.
 */
declare function ChatRoomStart<T extends ModuleType>(Space: ServerChatRoomSpace, Game: ServerChatRoomGame, LeaveRoom: ModuleScreens[T] | null, LeaveSpace: T | null, Background: string, BackgroundTagList: BackgroundTag[]): void;
/**
 * Create the list of chat room menu buttons
 * @returns {void} - Nothing
 */
declare function ChatRoomMenuBuild(): void;
/**
 * Checks if the player's owner is inside the chatroom.
 * @returns {boolean} - Returns TRUE if the player's owner is inside the room.
 */
declare function ChatRoomOwnerInside(): boolean;
/**
 * Updates the temporary drawing arrays for characters, to handle things that are dependent on the drawn chat room
 * characters rather than the ones actually present
 * @returns {void} - Nothing
 */
declare function ChatRoomUpdateDisplay(): void;
/**
 * Draws the status bubble next to the character
 * @param {Character} C - The status bubble to draw
 * @param {number} X - Screen X position
 * @param {number} Y - Screen Y position
 * @param {number} Zoom - Screen zoom
 * @param {CanvasRenderingContext2D} [Canvas] - Canvas to draw onto. Defaults to `MainCanvas`
 * @returns {void} - Nothing.
 */
declare function DrawStatus(C: Character, X: number, Y: number, Zoom: number, Canvas?: CanvasRenderingContext2D): void;
/**
 * Draws the status icons of a character
 * @param {OnlineCharacter} C The target character
 * @param {number} CharX Character's X position on canvas
 * @param {number} CharY Character's Y position on canvas
 * @param {number} Zoom Room zoom
 */
declare function ChatRoomDrawCharacterStatusIcons(C: OnlineCharacter, CharX: number, CharY: number, Zoom: number): void;
/**
 * Select the character (open dialog) and clear other chatroom displays.
 * @param {OnlineCharacter} C - The character to focus on. Does nothing if null.
 * @param {null | { mode?: DialogMenuMode, selfMode?: DialogSelfMenuName }} options - The type of dialog- and dialog-self subscreen te open
 * @returns {void} - Nothing
 */
declare function ChatRoomFocusCharacter(C: OnlineCharacter, options?: null | {
    mode?: DialogMenuMode;
    selfMode?: DialogSelfMenuName;
}): void;
/**
 * Sends the request to the server to check the current character's relationship status.
 * @returns {void} - Nothing.
 */
declare function ChatRoomCheckRelationships(): void;
/**
 * Displays /help content to the player if it's their first visit to a chatroom this session
 * @returns {void} - Nothing.
 */
declare function ChatRoomFirstTimeHelp(): void;
/**
 * Sets the current whisper target and flags a target update
 * @param {number} MemberNumber - The target member number to set. -1 to unselect
 * @returns {void} - Nothing
 */
declare function ChatRoomSetTarget(MemberNumber: number): void;
/**
 * Updates the chat input's placeholder text to reflect the current whisper target
 *
 * @deprecated No-oped in R104, automatically handled when the target is set
 * @returns {void} - Nothing.
 */
declare function ChatRoomTarget(): void;
/**
 * Updates the account to set the last chat room
 * @param {ServerChatRoomData | null} room - room to set it to. null to reset.
 * @returns {void} - Nothing
 */
declare function ChatRoomSetLastChatRoom(room: ServerChatRoomData | null): void;
/**
 * Triggers a chat room message for stimulation events.
 *
 * Chance is calculated for worn items can cause stimulation (things like plugs
 * and crotch ropes), then one is randomly selected in the list and if it passes
 * a random chance check, it will send a player-only message.
 *
 * @param {StimulationAction} Action - The action that happened
 * @returns {void} - Nothing.
 */
declare function ChatRoomStimulationMessage(Action: StimulationAction): void;
/**
 * @type {ScreenResizeHandler}
 */
declare function ChatRoomResize(load: boolean): void;
/**
 * @type {ScreenUnloadHandler}
 */
declare function ChatRoomUnload(): void;
/**
 * Draws arousal screen filter
 * @param {number} y1 - Y to draw filter at.
 * @param {number} h - Height of filter
 * @param {number} Width - Width of filter
 * @param {number} ArousalOverride - Override to the existing arousal value
 * @param {string} Color - XXX: that's a cursed color format; consider switching to {@link RGBColor}
 * @param {number} AlphaBonus
 * @returns {void} - Nothing.
 */
declare function ChatRoomDrawArousalScreenFilter(y1: number, h: number, Width: number, ArousalOverride: number, Color?: string, AlphaBonus?: number): void;
/**
 * Draws vibration screen filter for the specified player
 * @param {number} y1 - Y to draw filter at.
 * @param {number} h - Height of filter
 * @param {number} Width - Width of filter
 * @param {Character} C - Player to draw it for
 * @returns {void} - Nothing.
 */
declare function ChatRoomVibrationScreenFilter(y1: number, h: number, Width: number, C: Character): void;
/**
 * Draws vibration screen filter
 * @param {number} y1 - Y to draw filter at.
 * @param {number} h - Height of filter
 * @param {number} Width - Width of filter
 * @param {number} VibratorLower - 1-100 Strength of the vibrator "Down There"
 * @param {number} VibratorSides - 1-100 Strength of the vibrator at the breasts/nipples
 * @returns {void} - Nothing.
 */
declare function ChatRoomDrawVibrationScreenFilter(y1: number, h: number, Width: number, VibratorLower: number, VibratorSides: number): void;
/**
 * Runs the chatroom online bounty loop.
 * @returns {void} - Nothing.
 */
declare function ChatRoomUpdateOnlineBounty(): void;
/**
 * Updates the local view of character status
 * @param {Character} C - The character whose status we're updating
 * @param {CharacterOnlineStatus} Status - The new status to use
 * @returns {void} - Nothing.
 */
declare function ChatRoomStatusUpdateLocalCharacter(C: Character, Status: CharacterOnlineStatus): void;
/**
 * Updates the player status if needed and sends that new status in a chat message
 * @param {CharacterOnlineStatus} Status - The new status to use
 * @returns {void} - Nothing.
 */
declare function ChatRoomStatusUpdate(Status: CharacterOnlineStatus): void;
declare let ChatRoomStatusDeadKeys: string[];
/**
 * Stops the reply when the escape key is pressed
 * @param {KeyboardEvent} key
 */
declare function ChatRoomStopReplyOnEscape(key: KeyboardEvent): void;
/**
 * Sends the "Talk" status to other players if the player typed in the text box and there's a value in it
 * @param {KeyboardEvent} Key
 * @returns {void} - Nothing.
 */
declare function ChatRoomStatusUpdateTalk(Key: KeyboardEvent): void;
/**
 * Handler called when the chat input field changes
 * @this {HTMLTextAreaElement}
 * @param {Event} event
 */
declare function ChatRoomChatInputChangeHandler(this: HTMLTextAreaElement, event: Event): void;
/**
 * Manually adjust the size of `TextAreaChatLog` based on the (auto-expanded) `chatInput` height.
 *
 * Why manually? Because doing it automatically can get veeeery slow as the chat log grows in size.
 * @param {HTMLElement} chatInput
 */
declare function ChatRoomInputResize(chatInput: HTMLElement): void;
/**
 * Checks if status has expired or is otherwise no longer valid and resets status if so
 * @returns {void} - Nothing.
 */
declare function ChatRoomStatusCheckExpiration(): void;
/**
 * Clears the room customization data
 * @returns {void} - Nothing.
 */
declare function ChatRoomCustomizationClear(): void;
/**
 * Returns whether the current chat room has customization enabled or not
 */
declare function ChatRoomIsCustomized(): boolean | undefined;
/**
 * Update the state of the room customization
 * @param {boolean | undefined} toggle
 * @returns {void}
 */
declare function ChatRoomUpdateCustomization(toggle?: boolean | undefined): void;
/**
 * Use the room customization features if needed
 * @deprecated
 * @returns {void} - Nothing.
 */
declare function ChatRoomCustomizationRun(): void;
/** @type {ScreenDrawHandler} */
declare function ChatRoomDraw(): void;
/**
 * Runs the chatroom screen.
 * @type {ScreenRunHandler}
 */
declare function ChatRoomRun(time: number): void;
/**
 * Runs the arousal overlay.
 * @returns {boolean} - Returns true if the orgasm overlay is active and false otherwise.
 */
declare function ChatRoomDrawArousalOverlay(): boolean;
/**
 * @deprecated Use {@link ChatRoomStruggleSync} instead
 */
declare function ChatRoomStruggleDraw(): void;
/**
 * Updates struggle progress and syncs the DOM struggle bar with {@link ChatRoomStruggleData}.
 * @returns {void} - Nothing
 */
declare function ChatRoomStruggleSync(): void;
/**
 * Draws the chat room menu buttons
 * @deprecated Use {@link ChatRoomTopMenuSync} instead
 * @returns {void} - Nothing
 */
declare function ChatRoomMenuDraw(): void;
/**
 * Icon/color/tooltip state for one top-menu entry.
 * @param {ChatRoomMenuButton} menuId
 * @returns {{ image: string, state: ChatRoom.TopBarButtonState, hoverText: string | Node | readonly (string | Node)[] }}
 */
declare function ChatRoomMenuButtonVisualState(menuId: ChatRoomMenuButton): {
    image: string;
    state: ChatRoom.TopBarButtonState;
    hoverText: string | Node | readonly (string | Node)[];
};
/**
 * Syncs the DOM top menu with {@link ChatRoomMenuButtons} and per-button visuals.
 * @returns {void}
 */
declare function ChatRoomTopMenuSync(): void;
/**
 * Redirects the Mouse Down event to the map if needed
 * @param {PointerEvent} event
 * @returns {void} - Nothing
 */
declare function ChatRoomMouseDown(event: PointerEvent): void;
/**
 * Redirects the Mouse Up event to the map if needed
 * @param {PointerEvent} event
 * @returns {void} - Nothing
 */
declare function ChatRoomMouseUp(event: PointerEvent): void;
/**
 * Redirects the Mouse Move event to the map if needed
 * @param {PointerEvent} event
 * @returns {void} - Nothing
 */
declare function ChatRoomMouseMove(event: PointerEvent): void;
/**
 * Redirects the Mouse Wheel event to the map if needed
 * @type {MouseWheelEventListener}
 */
declare function ChatRoomMouseWheel(event: WheelEvent): void;
/**
 * Handles clicks the chatroom screen.
 * @type {MouseEventListener}
 */
declare function ChatRoomClick(event: PointerEvent): void;
/**
 * Copy a chat message's text to the clipboard.
 * @param {HTMLElement | null} messageElement
 */
declare function ChatRoomCopyMessageText(messageElement: HTMLElement | null): void;
/**
 * Right-click on a message in the chat log.
 * @param {PointerEvent} event
 */
declare function ChatRoomMessageRightClick(event: PointerEvent): void;
/**
 * Handles right-clicks in the chatroom screen.
 * @type {MouseEventListener}
 */
declare function ChatRoomRightClick(event: PointerEvent): void;
/**
 * The handler for the "Kneel" top menu button
 */
declare function ChatRoomToggleKneel(): void;
/**
 * The handler for the "Wardrobe" button
 */
declare function ChatRoomOpenWardrobeScreen(): void;
/**
 * The handler for the "Profile" button
 */
declare function ChatRoomOpenInformationScreen(): void;
/**
 * The handler for the "Admin" button
 */
declare function ChatRoomOpenAdminScreen(): void;
/**
 * Process chat room menu button clicks
 * @deprecated Use {@link ChatRoomMenuPerformAction} instead
 * @type {MouseEventListener}
 */
declare function ChatRoomMenuClick(event: PointerEvent): void;
/**
 * Runs the action for one top-menu button (formerly canvas hit-test + switch).
 * @param {ChatRoomMenuButton} action
 * @param {MouseEvent} event
 * @returns {void}
 */
declare function ChatRoomMenuPerformAction(action: ChatRoomMenuButton, event: MouseEvent): void;
/**
 * @returns {SafePromise<void>}
 */
declare function ChatRoomAttemptStandMinigameEnd(): SafePromise<void>;
/**
 * Checks if the given chat room visibility property causes it to be "private" (has any form of visibility control)
 * @param {ServerChatRoomData | ServerChatRoomSearchData | ServerChatRoomSettings | null | undefined} room - The visibility property to check
 * @returns {boolean} - Returns TRUE if the room is private. FALSE otherwise, or visibility is not set.
 */
declare function ChatRoomDataIsPrivate(room: ServerChatRoomData | ServerChatRoomSearchData | ServerChatRoomSettings | null | undefined): boolean;
/**
 * Checks if the current chat room is "private" (has any form of visibility control)
 * @returns {boolean} - Returns TRUE if the room is private. FALSE otherwise, or if room doesn't exist.
 */
declare function ChatRoomIsPrivate(): boolean;
/**
 * Checks if the given chat room access property causes it to be "locked" (has any form of access control)
 * @param {ServerChatRoomData | ServerChatRoomSearchData | ServerChatRoomSettings | null | undefined} room - The access property to check
 * @returns {boolean} - Returns TRUE if the room is locked. FALSE otherwise, or access is not set.
 */
declare function ChatRoomDataIsLocked(room: ServerChatRoomData | ServerChatRoomSearchData | ServerChatRoomSettings | null | undefined): boolean;
/**
 * Checks if the current chat room is "locked" (has any form of access control)
 * @returns {boolean} - Returns TRUE if the room is locked. FALSE otherwise, or if room doesn't exist.
 */
declare function ChatRoomIsLocked(): boolean;
/**
 * Checks if a given character has the needed permissions for a specific role
 * @param {OnlineCharacter} C - The character to check
 * @param {ServerChatRoomData} room - The roles to check
 * @param {"visible"|"access"} role
 * @returns {boolean} - Returns TRUE if the character matches any role. FALSE otherwise.
 */
declare function ChatRoomCharacterHasAnyRole(C: OnlineCharacter, room: ServerChatRoomData, role: "visible" | "access"): boolean;
/**
 * Checks if a given character has access to the room (can enter/leave) (meets the access list requirements)
 * @param {OnlineCharacter} C - The character to check
 * @returns {boolean} - Returns TRUE if the player has access to the room.
 */
declare function ChatRoomCharacterCanAccessRoom(C: OnlineCharacter): boolean;
/**
 * Checks if the player can leave the chatroom.
 * @returns {boolean} - Returns TRUE if the player can leave the current chat room.
 */
declare function ChatRoomCanLeave(): boolean;
/** When slowed, we can't leave quicker than this */
declare const ChatRoomSlowLeaveMinTime = 5000;
/**
 * Calculates the slow leave duration
 *
 * @param {number} level - The slow level
 * @param {number} skill - The evasion skill level
 * @param {number} min - The minimum cap
 * @returns {number} The slow leave duration
 */
declare function ChatRoomSlowLeaveDuration(level: number, skill: number, min: number): number;
declare function ChatRoomAttemptLeave(): void;
/**
 * Whether the player is currently leaving slowly
 */
declare function ChatRoomIsLeavingSlowly(): boolean;
/**
 * Cancel our attempt at leaving slowly
 */
declare function ChatRoomSlowLeaveCancel(): void;
/**
 * Processing function for the slow-leave "state machine"
 */
declare function ChatRoomProcessSlowLeave(): void;
/**
 * Make the player exit from the current chatroom
 * @param {boolean} clearCharacters - Whether the online character cache should be cleared
 */
declare function ChatRoomLeave(clearCharacters?: boolean): void;
/**
 * Keyboard handler for keys common to all subviews
 * @type {KeyboardEventListener}
 */
declare function ChatRoomCommonKeyDown(event: KeyboardEvent): boolean;
/**
 * Handles keyboard shortcuts in the chatroom screen.
 * @type {KeyboardEventListener}
 */
declare function ChatRoomKeyDown(event: KeyboardEvent): boolean;
/**
 * @type {ClipboardEventListener}
 */
declare function ChatRoomPaste(event: ClipboardEvent): void;
/**
 * Handles keyboard up event shortcuts in the chatroom screen.
 * @type {KeyboardEventListener}
 */
declare function ChatRoomKeyUp(event: KeyboardEvent): boolean;
/**
 * Scroll through the chat history
 *
 * @param {boolean} up Whether to scroll up or down
 * @returns {void}
 */
declare function ChatRoomScrollHistory(up: boolean): void;
/**
 * Sends the chat message to the room
 * @returns {void} - Nothing.
 */
declare function ChatRoomSendChat(): void;
/**
 * Send a player message to the server
 *
 * This function automatically formats and sends the message with all the information
 * needed to reconstruct it on the receiver.
 *
 * @param {"Chat"|"Whisper"|"Emote"} type
 * @param {string} msg
 * @param {string | null} [replyId]
 * @return {ServerChatRoomMessage}
 */
declare function ChatRoomGenerateChatRoomChatMessage(type: "Chat" | "Whisper" | "Emote", msg: string, replyId?: string | null): ServerChatRoomMessage;
/**
 * Send a specific chat message to the room
 * @param {string} msg
 * @returns {boolean}
 */
declare function ChatRoomSendChatMessage(msg: string): boolean;
/**
 * Send a whisper to a specific character
 * @param {number} targetNumber
 * @param {string} msg
 */
declare function ChatRoomSendWhisper(targetNumber: number, msg: string): "target-gone" | "target-out-of-range" | boolean;
/**
 * Sends message to user with HTML tags
 * @param {string} Content - InnerHTML for the message
 * @param {number} [Timeout] - total time to display the message in ms
 * @returns {void} - Nothing
 */
declare function ChatRoomSendLocal(Content: string, Timeout?: number): void;
/**
 * Removes (*) (/me) (/action) then sends message as emote
 * @param {string} msg - Emote message
 * @returns {void} - Nothing
 */
declare function ChatRoomSendEmote(msg: string): void;
/**
 * Sends message as attempt emote. Emote can be failed or succeeded.
 * @param {string} msg - Emote message
 * @deprecated
 * @returns {void} - Nothing
 */
declare function ChatRoomSendAttemptEmote(msg: string): void;
/**
 * Publishes common player actions (add, remove, swap) to the rest of the chatroom.
 *
 * Note that this will *not* update the server database,
 * which requires either {@link CharacterRefresh}, {@link ServerPlayerAppearanceSync} or {@link ChatRoomCharacterUpdate}.
 *
 * @param {Character} C - Character on which the action is done.
 * @param {string} Action - Action modifier
 * @param {Item | null | undefined} PrevItem - The item that has been removed.
 * @param {Item | null | undefined} NextItem - The item that has been added.
 * @returns {boolean} - whether we published anything to the chat.
 */
declare function ChatRoomPublishAction(C: Character, Action: string, PrevItem: Item | null | undefined, NextItem: Item | null | undefined): boolean;
/**
 * Updates an item on character for everyone in a chat room - replaces ChatRoomCharacterUpdate to cut on the lag.
 *
 * Note that this will *not* update the server database,
 * which requires either {@link CharacterRefresh}, {@link ServerPlayerAppearanceSync} or {@link ChatRoomCharacterUpdate}.
 *
 * @param {Character} C - Character to update.
 * @param {AssetGroupName} [Group] - Item group to update.
 * @returns {void} - Nothing.
 */
declare function ChatRoomCharacterItemUpdate(C: Character, Group?: AssetGroupName): void;
/**
 * Updates an item on a character for everyone in a chat room, for expression changes only.
 *
 * Note that this will *not* update the server database,
 * which requires either {@link CharacterRefresh}, {@link ServerPlayerAppearanceSync} or {@link ChatRoomCharacterUpdate}.
 *
 * @param {Character} C
 * @param {ExpressionGroupName} Group
 */
declare function ChatRoomCharacterExpressionUpdate(C: Character, Group: ExpressionGroupName): void;
/**
 * Publishes a custom action to the rest of the chatroom.
 *
 * Note that this will *not* update the server database,
 * which requires either {@link CharacterRefresh}, {@link ServerPlayerAppearanceSync} or {@link ChatRoomCharacterUpdate}.
 *
 * @param {string} msg - Tag of the action to send
 * @param {boolean} LeaveDialog - Whether or not the dialog should be left.
 * @param {ChatMessageDictionary} Dictionary - Dictionary of tags and data to send
 *     to the room.
 * @returns {void} - Nothing.
 */
declare function ChatRoomPublishCustomAction(msg: string, LeaveDialog: boolean, Dictionary: ChatMessageDictionary): void;
/**
 * Pushes the new character data/appearance to everyone else in a chat room and updates the server database.
 *
 * Note that this will *not* update the server database,
 * which requires either {@link CharacterRefresh} or {@link ServerPlayerAppearanceSync}.
 *
 * @param {Character} C - Character to update.
 * @returns {void} - Nothing.
 */
declare function ChatRoomCharacterUpdate(C: Character): void;
/**
 * Checks if the message contains mentions of the character. Case-insensitive.
 * @param {Character} C - Character to check mentions of
 * @param {string} msg - The message to check for mentions
 * @returns {boolean} - msg contains mention of C
 */
declare function ChatRoomMessageMentionsCharacter(C: Character, msg: string): boolean;
/**
 * Escapes a given string.
 * @param {string} str - Text to escape.
 * @returns {string} - Escaped string.
 */
declare function ChatRoomHTMLEntities(str: string): string;
/**
 * Check is the player is either the sender of a message, or its target.
 *
 * @param {ServerChatRoomMessage} data - The chat message to check for involvment.
 * @returns {boolean} true if the player is involved, false otherwise.
 */
declare function ChatRoomMessageInvolvesPlayer(data: ServerChatRoomMessage): boolean;
/**
 * Checks whether the given character's interactions are impacted by the player's sensory-deprivation.
 *
 * @param {Character} character - The character to check.
 * @returns {boolean} true if the player is sensory-deprived from character, false otherwise.
 */
declare function ChatRoomIsCharacterImpactedBySensoryDeprivation(character: Character): boolean;
/** @type {ChatRoomMessageExtractor[]} */
declare var ChatRoomMessageExtractors: ChatRoomMessageExtractor[];
/**
 * Global list of handlers for incoming messages.
 * @type {ChatRoomMessageHandler[]}
 */
declare var ChatRoomMessageHandlers: ChatRoomMessageHandler[];
/**
 * Adds a function to the list of message extractors.
 *
 * @see ChatRoomMessageExtractor for more info.
 * @public
 *
 * @param {ChatRoomMessageExtractor} func - The extractor to register
 */
declare function ChatRoomRegisterMessageExtractor(func: ChatRoomMessageExtractor): void;
/**
 * Adds a function to the list of message handlers
 *
 * @see ChatRoomMessageHandler for more info.
 * @public
 *
 * @param {ChatRoomMessageHandler} handler - The handler to register
 */
declare function ChatRoomRegisterMessageHandler(handler: ChatRoomMessageHandler): void;
/**
 * Performs the processing for an hidden message.
 *
 * @param {ServerChatRoomMessage} data
 * @param {OnlineCharacter} SenderCharacter
 * @returns {boolean}
 */
declare function ChatRoomMessageProcessHidden(data: ServerChatRoomMessage, SenderCharacter: OnlineCharacter): boolean;
/**
 * Extracts the metadata and message substitutions from a message's dictionary.
 *
 * @param {ServerChatRoomMessage} data - The message to parse.
 * @param {Character} SenderCharacter - The resolved character that sent that message.
 * @returns {{ metadata: IChatRoomMessageMetadata, substitutions: CommonSubtituteSubstitution[] }}
 */
declare function ChatRoomMessageDefaultMetadataExtractor(data: ServerChatRoomMessage, SenderCharacter: Character): {
    metadata: IChatRoomMessageMetadata;
    substitutions: CommonSubtituteSubstitution[];
};
/**
 * Gets a set of dictionary substitutions used when the given character is the source character of a chat message.
 * @param {ServerChatRoomMessage} data - The raw message data
 * @param {Character} character - The source character
 * @returns {CommonSubtituteSubstitution[]} - A list of dictionary substitutions that should be applied
 */
declare function ChatRoomGetSourceCharacterSubstitutions(data: ServerChatRoomMessage, character: Character): CommonSubtituteSubstitution[];
/**
 * Gets a set of dictionary substitutions used when the given character is the target character of a chat message.
 * @param {Character} character - The target character
 * @param {boolean} isSelf - If true, indicates that the target character is also the sender of the message (i.e. is
 * doing something to themselves)
 * @param {number} [index] - If the character is an additional target, the index that the substitution tags should be
 * given
 * @returns {CommonSubtituteSubstitution[]} - A list of dictionary substitutions that should be applied
 */
declare function ChatRoomGetTargetCharacterSubstitutions(character: Character, isSelf: boolean, index?: number): CommonSubtituteSubstitution[];
/**
 * Gets a set of dictionary substitutions used for the focus group
 * @param {ServerChatRoomMessage} data - The raw message data
 * @param {AssetGroup} focusGroup - The group being acted upon by the chat message
 * @param {Character} targetCharacter - The target character of the message
 * @returns {[string,string][]} - A list of dictionary substitutions that should be applied
 */
declare function ChatRoomGetFocusGroupSubstitutions(data: ServerChatRoomMessage, focusGroup: AssetGroup, targetCharacter: Character): [string, string][];
/**
 * Extracts all metadata and substitutions requested by a message.
 *
 * This goes through ChatRoomMessageExtractors and calls them in order
 * on the recieved message, collecting their output (metadata & tag substitutions).
 *
 * @param {ServerChatRoomMessage} data
 * @param {Character} sender
 * @returns {{ metadata: IChatRoomMessageMetadata, substitutions: CommonSubtituteSubstitution[] }}
 */
declare function ChatRoomMessageRunExtractors(data: ServerChatRoomMessage, sender: Character): {
    metadata: IChatRoomMessageMetadata;
    substitutions: CommonSubtituteSubstitution[];
};
/**
 * Run the message handlers on a given message.
 *
 * This runs a message and its metadata through the prioritized list
 * of ChatRoomMessageHandlers, and stops processing if one of them
 * requests it, ignoring the rest.
 *
 * @param {"pre"|"post"} type - The type of processing to perform
 * @param {ServerChatRoomMessage} data - The recieved message
 * @param {OnlineCharacter} sender - The actual message sender character object
 * @param {string} msg - The escaped message, likely different from data.Contents
 * @param {IChatRoomMessageMetadata} [metadata] - The message metadata, only available for post-handlers
 * @returns {boolean | string}
 */
declare function ChatRoomMessageRunHandlers(type: "pre" | "post", data: ServerChatRoomMessage, sender: OnlineCharacter, msg: string, metadata?: IChatRoomMessageMetadata): boolean | string;
/**
 * Handles the reception of a chatroom message.
 *
 * @see ChatRoomMessageHandler for more information
 * @param {ServerChatRoomMessage} data - Message object containing things like the message type, sender, content, etc.
 * @returns {void} - Nothing.
 */
declare function ChatRoomMessage(data: ServerChatRoomMessage): void;
/**
 * @this {HTMLButtonElement}
 */
declare function ChatRoomMessageNameClick(this: HTMLButtonElement): void;
/**
 * Returns the HTML element for the message with the given ID
 * @param {string} id
 * @returns {HTMLElement | null}
 */
declare function ChatRoomMessageGetById(id: string): HTMLElement | null;
/**
 * Returns the ID of the message that this message is a reply to
 * @returns {string | null}
 */
declare function ChatRoomMessageGetReplyId(): string | null;
/**
 * Returns the name of the character that this message is a reply to.
 * We get the wrong name when replying to reply that's what this is for.
 * @param {string} msgId
 * @param {boolean} isWhisper
 * @returns {string | null}
 */
declare function ChatRoomMessageGetReplyName(msgId: string, isWhisper?: boolean): string | null;
/**
 * @param {string} msgId
 * @returns {string | null}
 */
declare function ChatRoomMessageGetReplyContent(msgId: string): string | null;
/**
 * Figures out the type of the message with the given ID
 * @param {string} msgId
 * @returns {"Chat" | "Whisper"}
 */
declare function ChatRoomMessageGetType(msgId: string): "Chat" | "Whisper";
/**
 * Closes the reply.
 */
declare function ChatRoomMessageReplyStop(): void;
/**
 * Sets the reply to the message with the given ID
 * @param {string} msgId
 */
declare function ChatRoomMessageSetReply(msgId: string): void;
/**
 * Creates the HTML element for a reply message
 * @param {string|undefined} msgId
 * @param {string} displayMessage
 * @param {{ time: string, sender?: number }} data
 * @returns {(HTMLSpanElement | string)[]}
 */
declare function ChatRoomMessageCreateReplyMessageElement(msgId: string | undefined, displayMessage: string, data: {
    time: string;
    sender?: number;
}): (HTMLSpanElement | string)[];
/**
 * Scroll to the passed message (be it either via the element or its message ID), accounting for the offset of the sticky chat room separators
 * @param {HTMLElement} msg
 */
declare function ChatRoomScrollToReplyID(msg: HTMLElement): void;
/**
 * Update the Chat log with the recieved message
 *
 * @param {ServerChatRoomMessage} data
 * @param {string} msg
 * @param {OnlineCharacter} SenderCharacter
 * @param {IChatRoomMessageMetadata} metadata
 * @returns {HTMLDivElement | null}
 */
declare function ChatRoomMessageDisplay(data: ServerChatRoomMessage, msg: string, SenderCharacter: OnlineCharacter, metadata: IChatRoomMessageMetadata): HTMLDivElement | null;
/**
 * Whether to replace message details which reveal information about an unseen/unheard character
 * @param {Character} C - The character whose identity should remain unknown
 * @returns {boolean} - Whether the character details should be hidden
 */
declare function ChatRoomHideIdentity(C: Character): boolean;
/**
 * Adds a character into the chat room.
 * @param {OnlineCharacter} newCharacter - The new character to be added to the chat room.
 * @param {ServerAccountDataSynced} newRawCharacter - The raw character data of the new character as it was received from the server.
 * @returns {void} - Nothing
 */
declare function ChatRoomAddCharacterToChatRoom(newCharacter: OnlineCharacter, newRawCharacter: ServerAccountDataSynced): void;
/**
 * Handles the reception of the complete room data from the server.
 * @param {unknown} obj - Room object containing the updated chatroom data.
 * @returns {obj is ChatRoomSettings} - Returns true if the passed properties are valid and false if they're invalid.
 */
declare function ChatRoomValidateProperties(obj: unknown): obj is ChatRoomSettings;
/**
 * Handles the reception of the data for a room we've just entered.
 *
 * This only happens once per ChatRoom "lifetime".
 *
 * @param {ServerChatRoomSyncMessage} data - Room object containing the new chatroom data.
 * @returns {Promise<void>} - Nothing.
 */
declare function ChatRoomSync(data: ServerChatRoomSyncMessage): Promise<void>;
/**
 * Handles the reception of the character data of a single player from the server.
 * @param {ServerChatRoomSyncCharacterResponse} data - object containing the character's data.
 * @returns {void} - Nothing.
 */
declare function ChatRoomSyncCharacter(data: ServerChatRoomSyncCharacterResponse): void;
/**
 * Handles the reception of the character data of a newly joined player from the server.
 * @param {ServerChatRoomSyncMemberJoinResponse} data - object containing the joined character's data.
 * @returns {void} - Nothing.
 */
declare function ChatRoomSyncMemberJoin(data: ServerChatRoomSyncMemberJoinResponse): void;
/**
 * Handles the reception of the leave notification of a player from the server.
 * @param {ServerChatRoomLeaveResponse} data - Room object containing the leaving character's member number.
 * @returns {void} - Nothing.
 */
declare function ChatRoomSyncMemberLeave(data: ServerChatRoomLeaveResponse): void;
/**
 * Handles the reception of the room properties from the server.
 * @param {ServerChatRoomSyncPropertiesMessage} data - Room object containing the updated chatroom properties.
 * @returns {void} - Nothing.
 */
declare function ChatRoomSyncRoomProperties(data: ServerChatRoomSyncPropertiesMessage): void;
/**
 * Handles the swapping of two players by a room administrator.
 * @param {ServerChatRoomReorderResponse} data - Object containing the member numbers of the swapped characters.
 * @returns {void} - Nothing.
 */
declare function ChatRoomSyncReorderPlayers(data: ServerChatRoomReorderResponse): void;
/**
 * Updates a single character in the chatroom
 * @param {ServerChatRoomSyncCharacterResponse} data - Data object containing the new character data.
 * @deprecated Wired to {@link ChatRoomSyncCharacter}
 * @returns {void} - Nothing.
 */
declare function ChatRoomSyncSingle(data: ServerChatRoomSyncCharacterResponse): void;
/**
 * Updates a single character's expression in the chatroom.
 * @param {ServerCharacterExpressionResponse} data - Data object containing the new character expression data.
 * @returns {void} - Nothing.
 */
declare function ChatRoomSyncExpression(data: ServerCharacterExpressionResponse): void;
/**
 * Updates a single character's pose in the chatroom.
 * @param {ServerCharacterPoseResponse} data - Data object containing the new character pose data.
 * @returns {void} - Nothing.
 */
declare function ChatRoomSyncPose(data: ServerCharacterPoseResponse): void;
/**
 * Updates a single character's arousal progress in the chatroom.
 * @param {ServerCharacterArousalResponse} data - Data object containing the new character arousal data.
 * @returns {void} - Nothing.
 */
declare function ChatRoomSyncArousal(data: ServerCharacterArousalResponse): void;
/**
 * Updates a single item on a specific character in the chatroom.
 * @param {ServerChatRoomSyncItemResponse} data - Data object containing the data pertaining to the singular item to update.
 * @returns {void} - Nothing.
 */
declare function ChatRoomSyncItem(data: ServerChatRoomSyncItemResponse): void;
/**
 * Refreshes the chat log elements for Player
 * @returns {void} - Nothing.
 */
declare function ChatRoomRefreshChatSettings(): void;
/**
 * Shows the current character's profile (Information Sheet screen)
 * @returns {void} - Nothing.
 */
declare function DialogViewProfile(): void;
/**
 * Brings the player into the main hall and starts the maid punishment sequence
 * @returns {SafePromise<void>}
 */
declare function DialogCallMaids(): SafePromise<void>;
/**
 * Triggered when the player assists another player to struggle out, the bonus is evasion / 2 + 1, with penalties if
 * the player is restrained.
 * @param {Character | null} [C] - The character to struggle assist
 * @returns {void} - Nothing.
 */
declare function ChatRoomStruggleAssist(C?: Character | null): void;
/**
 * Triggered when the player assists another player to by giving lockpicks
 * @returns {void} - Nothing.
 */
declare function ChatRoomGiveLockpicks(): void;
/**
 * Triggered when the player grabs another player's leash
 * @param {Character | null} [C] - The character to hold the leash
 * @returns {void} - Nothing.
 */
declare function ChatRoomHoldLeash(C?: Character | null): void;
/**
 * Handle the reply to a leash being held
 * @param {OnlineCharacter} SenderCharacter
 */
declare function ChatRoomDoHoldLeash(SenderCharacter: OnlineCharacter): void;
/**
 * Triggered when the player lets go of another player's leash
 * @param {Character | null} [C] - The character to stop holding the leash
 * @returns {void} - Nothing.
 */
declare function ChatRoomStopHoldLeash(C?: Character | null): void;
/**
 * Handle breaking off a leash
 * @param {null | Exclude<ServerChatRoomJoinResponse, "JoinedRoom"> | "RoomBlocked" | "GhostList" | "TempHidden" | "Timeout"} event
 */
declare function ChatRoomBreakLeash(event: null | Exclude<ServerChatRoomJoinResponse, "JoinedRoom"> | "RoomBlocked" | "GhostList" | "TempHidden" | "Timeout"): void;
/**
 * Handle the reply to a leash being released
 * @param {Character} SenderCharacter
 */
declare function ChatRoomDoStopHoldLeash(SenderCharacter: Character): void;
/**
 * Triggered when a leash holder changes rooms
 * @returns {void} - Nothing.
 */
declare function ChatRoomPingLeashedPlayers(): void;
/**
 * Handle the reply to a leash ping
 * @param {Character} SenderCharacter
 */
declare function ChatRoomDoPingLeashedPlayers(SenderCharacter: Character): void;
/**
 * Handle the reply to a leash being broken
 * @param {OnlineCharacter} SenderCharacter
 */
declare function ChatRoomDoRemoveLeash(SenderCharacter: OnlineCharacter): void;
/**
 * Triggered when a character makes another character kneel/stand.
 * @param {Character | null} [C] - The character to kneel/stand
 * @returns {void} - Nothing
 */
declare function ChatRoomKneelStandAssist(C?: Character | null): void;
/**
 * Triggered when a character stops another character from leaving.
 * @param {Character | null} [C] - The character to stop leaving
 * @returns {void} - Nothing
 */
declare function ChatRoomStopLeave(C?: Character | null): void;
/**
 * Triggered when a character interrupt online struggles on another character.
 * @param {Character | null} [C] - The character to interrupt online struggles
 * @returns {void} - Nothing
 */
declare function ChatRoomOnlineStruggleInterrupt(C?: Character | null): void;
/**
 * Sends an administrative command to the server for the chat room from the character dialog.
 * @param {"Move"|"Kick"|"Ban"} ActionType - Type of action performed.
 * @param {boolean | string} [Publish] - Whether or not the action should be published.
 * @returns {void} - Nothing
 */
declare function ChatRoomAdminAction(ActionType: "Move" | "Kick" | "Ban", Publish?: boolean | string): void;
/**
 * Sends an administrative command to the server from the chat text field.
 * @param {"Ban"|"Unban"|"Kick"|"Promote"|"Demote"|"Whitelist"|"Unwhitelist"|"Move"} ActionType - Type of action performed.
 * @param {string | number | Character} Argument - Target number of the action.
 * @returns {void} - Nothing
 */
declare function ChatRoomAdminChatAction(ActionType: "Ban" | "Unban" | "Kick" | "Promote" | "Demote" | "Whitelist" | "Unwhitelist" | "Move", Argument: string | number | Character): void;
/**
 * Gets the player's current time as a string.
 * @returns {string} - The player's current local time as a string.
 */
declare function ChatRoomCurrentTime(): string;
/**
 * Adds or removes an online member to/from a specific list. (From the dialog menu)
 * @param {"Add" | "Remove"} Operation - Operation to perform.
 * @param {"WhiteList" | "FriendList" | "BlackList" | "GhostList" | "DrawFocusList"} ListType - Name of the list to alter. (Whitelist, friendlist, blacklist, ghostlist, drawfocuslist)
 * @param {"FriendRequest"} [notification] - used to send notifications
 * @returns {void} - Nothing
 */
declare function ChatRoomListManage(Operation: "Add" | "Remove", ListType: "WhiteList" | "FriendList" | "BlackList" | "GhostList" | "DrawFocusList", notification?: "FriendRequest"): void;
/**
 * Adds or removes an online member to/from a specific list from a typed message.
 * @param {number[]} List - List to add to or remove from.
 * @param {boolean} Adding - If TRUE adding to the list, if FALSE removing from the list.
 * @param {string} Argument - Member number to add/remove.
 * @param {"FriendRequest"} [notification] - used to send notifications
 * @deprecated Use {@link ChatRoomListUpdate}
 * @returns {void} - Nothing
 */
declare function ChatRoomListManipulation(List: number[], Adding: boolean, Argument: string, notification?: "FriendRequest"): void;
/** @type {Map<string, number>} */
declare const ChatRoomLastFriendRequest: Map<string, number>;
/**
 * Sends a notification message when a friend request is received.
 * @param {OnlineCharacter} SenderCharacter - The character who sent the request.
 * @param {ServerChatRoomMessage} data - The chat message data.
 * @returns {void} - Nothing
 */
declare function ChatRoomFriendMessage(SenderCharacter: OnlineCharacter, data: ServerChatRoomMessage): void;
/**
 * Updates character lists for the player and saves the change
 * @param {number[]} list - The array of member numbers to update
 * @param {boolean} adding - If TRUE adding to the list, if FALSE removing from the list
 * @param {number} memberNumber - The member number to add/remove
 * @param {"FriendRequest"} [notification] - used to send notifications
 * @param {boolean} [sync] - if true, will sync the list to the server
 * @returns {void} - Nothing
 */
declare function ChatRoomListUpdate(list: number[], adding: boolean, memberNumber: number, notification?: "FriendRequest", sync?: boolean): void;
/**
 * Adds a list of character(s) into the Focus List
 * @param {Character[]} characters - Characters to add
 * @param {boolean} [enableMessage] - If enabled, will tell (warn) the user when the focus feature becomes enabled (empty -> non-empty)
 * @returns {Character[]} - Characters that were actually added (not already in the list)
 */
declare function ChatRoomDrawFocusListAdd(characters: Character[], enableMessage?: boolean): Character[];
/**
 * Removes a list of character(s) from the Focus List
 * @param {Character[]} characters - Characters to remove
 * @returns {Character[]} - Characters that were actually removed (were in the list)
 */
declare function ChatRoomDrawFocusListRemove(characters: Character[]): Character[];
/**
 * Clears the Focus List
 */
declare function ChatRoomDrawFocusListClear(): void;
/**
 * Handles reception of data pertaining to if applying an item is allowed.
 * @param {ServerChatRoomAllowItemResponse} data - Data object containing if the player is allowed to interact with a character.
 * @returns {void} - Nothing
 */
declare function ChatRoomAllowItem(data: ServerChatRoomAllowItemResponse): void;
/**
 * Opens the appearance editor for the given character
 * @param {Character} C
 */
declare function ChatRoomAppearanceLoadCharacter(C: Character): void;
/**
 * Triggered when the player wants to change another player's outfit.
 * @returns {void} - Nothing
 */
declare function DialogChangeClothes(): void;
/**
 * Triggered when the player selects an ownership dialog option. (It can change money and reputation)
 * @param {"Propose" | "Accept" | "Release" | "Break"} RequestType - Type of request being performed.
 * @returns {void} - Nothing
 */
declare function ChatRoomSendOwnershipRequest(RequestType: "Propose" | "Accept" | "Release" | "Break"): void;
/**
 * Triggered when the player selects an lovership dialog option. (It can change money and reputation)
 * @param {"Propose" | "Accept" | "Release" | "Break"} RequestType - Type of request being performed.
 * @returns {void} - Nothing
 */
declare function ChatRoomSendLovershipRequest(RequestType: "Propose" | "Accept" | "Release" | "Break"): void;
/**
 * Triggered when the player picks a drink from a character's maid tray.
 * @param {string} DrinkType - Drink chosen.
 * @param {number} Money - Cost of the drink.
 * @returns {void} - Nothing
 */
declare function ChatRoomDrinkPick(DrinkType: string, Money: number): void;
/** @type {(RuleType: LogNameType[keyof LogNameType], Option: "Quest" | "Leave") => void} */
declare function ChatRoomSendLoverRule(RuleType: "Accepted" | "AmandaCollared" | "AmandaCollaredWithCurfew" | "AmandaLover" | "AmandaMistress" | "AmandaSarahLovers" | "Auctioned" | "BedBlack" | "BedPink" | "BedWhite" | "BlockAccessOther" | "BlockAccessSelf" | "BlockCage" | "BlockChange" | "BlockChangePose" | "BlockEmote" | "BlockFamilyKey" | "BlockKey" | "BlockLoverLockOwner" | "BlockLoverLockSelf" | "BlockNickname" | "BlockOwnerLockSelf" | "BlockRemote" | "BlockRemoteSelf" | "BlockTalk" | "BlockWhisper" | "BondageCollege" | "Cage" | "Caught" | "ClubMistress" | "ClubSlave" | "Committed" | "DailyJobDone" | "DeviousChallenge" | "Dominant" | "Escaped" | "Expansion" | "FailedLockPick" | "ForbiddenWords" | "ForbiddenWordsMute" | "ForceGGTS" | "Hide" | "IntroductionDone" | "Isolated" | "JenniferCollared" | "JenniferCollaredWithCurfew" | "JenniferLover" | "JenniferMistress" | "Joined" | "JoinedSorority" | "KeyDeposit" | "KidnapSophie" | "LeadSorority" | "LockOutOfPrivateRoom" | "Locked" | "MaidOpinion" | "MaidsDisabled" | "Mastery" | "MistressWasPaid" | "ModifierDuration" | "ModifierLevel" | "OwnerBeepActive" | "OwnerBeepTimer" | "Pony" | "PonyExam" | "ReleasedCollar" | "ReleasedFromOwner" | "RentRoom" | "ReputationMaxed" | "SarahCameWithPlayer" | "SarahCollared" | "SarahCollaredWithCurfew" | "SarahLover" | "SarahWillBePunished" | "SecondExpansion" | "Security" | "SidneyCollared" | "SidneyCollaredWithCurfew" | "SidneyLover" | "SidneyMistress" | "SleepCage" | "Stolen" | "Submissive" | "TeacherKey" | "Trainer" | "TrainerExam" | "Training" | "Wardrobe" | LogNameAdvanced, Option: "Leave" | "Quest"): void;
/** @type {(RuleType: LogNameType[keyof LogNameType], Option: "Quest" | "Leave") => void} */
declare function ChatRoomSendOwnerRule(RuleType: "Accepted" | "AmandaCollared" | "AmandaCollaredWithCurfew" | "AmandaLover" | "AmandaMistress" | "AmandaSarahLovers" | "Auctioned" | "BedBlack" | "BedPink" | "BedWhite" | "BlockAccessOther" | "BlockAccessSelf" | "BlockCage" | "BlockChange" | "BlockChangePose" | "BlockEmote" | "BlockFamilyKey" | "BlockKey" | "BlockLoverLockOwner" | "BlockLoverLockSelf" | "BlockNickname" | "BlockOwnerLockSelf" | "BlockRemote" | "BlockRemoteSelf" | "BlockTalk" | "BlockWhisper" | "BondageCollege" | "Cage" | "Caught" | "ClubMistress" | "ClubSlave" | "Committed" | "DailyJobDone" | "DeviousChallenge" | "Dominant" | "Escaped" | "Expansion" | "FailedLockPick" | "ForbiddenWords" | "ForbiddenWordsMute" | "ForceGGTS" | "Hide" | "IntroductionDone" | "Isolated" | "JenniferCollared" | "JenniferCollaredWithCurfew" | "JenniferLover" | "JenniferMistress" | "Joined" | "JoinedSorority" | "KeyDeposit" | "KidnapSophie" | "LeadSorority" | "LockOutOfPrivateRoom" | "Locked" | "MaidOpinion" | "MaidsDisabled" | "Mastery" | "MistressWasPaid" | "ModifierDuration" | "ModifierLevel" | "OwnerBeepActive" | "OwnerBeepTimer" | "Pony" | "PonyExam" | "ReleasedCollar" | "ReleasedFromOwner" | "RentRoom" | "ReputationMaxed" | "SarahCameWithPlayer" | "SarahCollared" | "SarahCollaredWithCurfew" | "SarahLover" | "SarahWillBePunished" | "SecondExpansion" | "Security" | "SidneyCollared" | "SidneyCollaredWithCurfew" | "SidneyLover" | "SidneyMistress" | "SleepCage" | "Stolen" | "Submissive" | "TeacherKey" | "Trainer" | "TrainerExam" | "Training" | "Wardrobe" | LogNameAdvanced, Option: "Leave" | "Quest"): void;
/** @type {(RuleType: LogNameAdvanced) => void} */
declare function ChatRoomAdvancedRule(RuleType: LogNameAdvanced): void;
declare function ChatRoomForbiddenWords(): void;
/**
 * Sends a rule / restriction / punishment to the player's slave/lover client, it will be handled on the slave/lover's
 * side when received.
 * @param {LogNameType[keyof LogNameType]} RuleType - The rule selected.
 * @param {"Quest" | "Leave"} Option - If the rule is a quest or we should just leave the dialog.
 * @param {"Owner" | "Lover"} Sender - Type of the sender
 * @returns {void} - Nothing
 */
declare function ChatRoomSendRule(RuleType: LogNameType[keyof LogNameType], Option: "Quest" | "Leave", Sender: "Owner" | "Lover"): void;
/**
 * @param {LogNameType["LoverRule"]} RuleType
 * @returns {boolean}
 */
declare function ChatRoomGetLoverRule(RuleType: LogNameType["LoverRule"]): boolean;
/**
 * @param {LogNameType["OwnerRule"]} RuleType
 * @returns {boolean}
 */
declare function ChatRoomGetOwnerRule(RuleType: LogNameType["OwnerRule"]): boolean;
/**
 * Return TRUE if the current character allows to change her own nickname by her owner
 * @returns {boolean}
 */
declare function ChatRoomCanChangeNickname(): boolean;
/**
 * Enters the submissive character nickname edit/lock screen
 * @returns {void}
 */
declare function ChatRoomChangeNickname(): void;
/**
 * @returns {SafePromise<void>}
 */
declare function ChatRoomMaidSentOutForDrinks(): SafePromise<void>;
/**
 * Gets a rule from the current character
 * @param {LogNameType[("OwnerRule" | "LoverRule")]} RuleType - The name of the rule to retrieve.
 * @param {"Owner" | "Lover"} Sender - Type of the sender
 * @returns {boolean} - The owner or lover rule corresponding to the requested rule name
 */
declare function ChatRoomGetRule(RuleType: LogNameType[("OwnerRule" | "LoverRule")], Sender: "Owner" | "Lover"): boolean;
/**
 * Processes a rule sent to the player from her owner or from her lover.
 * @param {ServerChatRoomMessage} data - Received rule data object.
 * @param {OnlineCharacter} sender
 * @returns {void}
 */
declare function ChatRoomSetRule(data: ServerChatRoomMessage, sender: OnlineCharacter): void;
/**
 * Sends quest money to the player's owner.
 * @returns {void} - Nothing
 */
declare function ChatRoomGiveMoneyForOwner(): void;
/**
 * Handles the reception of quest data, when payment is received.
 * @param {number} questGiverNumber
 * @param {number} paymentAmount
 * @returns {void} - Nothing
 */
declare function ChatRoomPayQuest(questGiverNumber: number, paymentAmount: number): void;
/**
 * Triggered when online game data comes in
 * @param {ServerGameOnlineBountyData["OnlineBounty"]} data - Game data to process, sent to the current game handler.
 * @param {number} sender
 * @returns {void} - Nothing
 */
declare function ChatRoomOnlineBountyHandleData(data: ServerGameOnlineBountyData["OnlineBounty"], sender: number): void;
/**
 *
 * @param {unknown} packet
 * @returns {packet is ServerChatRoomGameResponseBase<unknown>}
 */
declare function ServerPacketIsChatRoomGameResponse(packet: unknown): packet is ServerChatRoomGameResponseBase<unknown>;
/**
 * @param {ServerChatRoomGameResponseBase<unknown>} packet
 * @returns {packet is ServerChatRoomGameResponseBase<ServerGameKinkyDungeonData>}
 */
declare function ServerPacketIsChatRoomGameKinkyDungeon(packet: ServerChatRoomGameResponseBase<unknown>): packet is ServerChatRoomGameResponseBase<ServerGameKinkyDungeonData>;
/**
 * @param {ServerChatRoomGameResponseBase<unknown>} packet
 * @returns {packet is ServerChatRoomGameResponseBase<ServerGameOnlineBountyData>}
 */
declare function ServerPacketIsChatRoomGameOnlineBounty(packet: ServerChatRoomGameResponseBase<unknown>): packet is ServerChatRoomGameResponseBase<ServerGameOnlineBountyData>;
/**
 * Triggered when a game message comes in, we forward it to the current online game being played.
 * @param {unknown} data - Game data to process, sent to the current game handler.
 * @returns {void} - Nothing
 */
declare function ChatRoomGameResponse(data: unknown): void;
/**
 * Triggered when the player uses the /safeword command, we revert the character if safewords are enabled, and display
 * a warning in chat if not.
 * @returns {void} - Nothing
 */
declare function ChatRoomSafewordChatCommand(): void;
/**
 * Triggered when the player activates her safeword to revert, we swap her appearance to the state when she entered the
 * chat room lobby, minimum permission becomes whitelist and up.
 * @returns {void} - Nothing
 */
declare function ChatRoomSafewordRevert(): void;
/**
 * Triggered when the player activates her safeword and wants to be released, we remove all bondage from her and return
 * her to the chat search screen.
 * @returns {void} - Nothing
 */
declare function ChatRoomSafewordRelease(): void;
/**
 * Concatenates the list of users to ban.
 * @param {("BlackList" | "GhostList")[]} [IncludesTypes] - The types of lists to concatenate to the banlist
 * @param {readonly number[]} [ExistingList] - The existing Banlist, if applicable
 * @returns {number[]} Complete array of members to ban
 */
declare function ChatRoomConcatenateBanList(IncludesTypes?: ("BlackList" | "GhostList")[], ExistingList?: readonly number[]): number[];
/**
 * Concatenates the list of users for the whitelist.
 * @param {("Owner" | "Lovers" | "Friends" | "Whitelist")[]} [IncludesTypes] - The types of lists to concatenate to the whitelist
 * @param {readonly number[]} [ExistingList] - The existing Whitelist, if applicable
 * @returns {number[]} Complete array of whitelisted members
 */
declare function ChatRoomConcatenateWhitelist(IncludesTypes?: ("Owner" | "Lovers" | "Friends" | "Whitelist")[], ExistingList?: readonly number[]): number[];
/**
 * Concatenates the list of users for Admin list.
 * @param {("Owner" | "Lovers")[]} [IncludesTypes] - The types of lists to concatenate to the adminlist
 * @param {readonly number[]} [ExistingList] - The existing Admin list, if applicable
 * @returns {number[]} Complete array of admin members
 * @deprecated
 */
declare function ChatRoomConcatenateAdminList(IncludesTypes?: ("Owner" | "Lovers")[], ExistingList?: readonly number[]): number[];
/**
 * Handles a request from another player to read the player's log entries that they are permitted to read. Lovers and
 * owners can read certain entries from the player's log.
 * @param {OnlineCharacter | number} charOrNumber - A character object representing the requester, or the account number of the requester.
 * @returns {void} - Nothing
 */
declare function ChatRoomGetLoadRules(charOrNumber: OnlineCharacter | number): void;
/**
 * Handles a response from another player containing the rules that the current player is allowed to read.
 * @param {Character} C - Character to set the rules on
 * @param {LogRecord[]} Rule - An array of rules that the current player can read.
 * @returns {void} - Nothing
 */
declare function ChatRoomSetLoadRules(C: Character, Rule: LogRecord[]): void;
/**
 * Take a screenshot of all characters in the chatroom
 * @returns {void} - Nothing
 */
declare function ChatRoomPhotoFullRoom(): void;
/**
 * Take a screenshot of the player and current character
 * @returns {void} - Nothing
 */
declare function DialogPhotoCurrentCharacters(): void;
/**
 * Take a screenshot of the player
 * @returns {void} - Nothing
 */
declare function DialogPhotoPlayer(): void;
/**
 * Take a screenshot in a chatroom, temporary removing emoticons
 * @param {number} Left - Position of the area to capture from the left of the canvas
 * @param {number} Top - Position of the area to capture from the top of the canvas
 * @param {number} Width - Width of the area to capture
 * @param {number} Height - Height of the area to capture
 * @param {readonly Character[]} Characters - The characters that will be included in the screenshot
 * @returns {void} - Nothing
 */
declare function ChatRoomPhoto(Left: number, Top: number, Width: number, Height: number, Characters: readonly Character[]): void;
/**
 * Returns whether the most recent chat message is on screen
 * @returns {boolean} - TRUE if the screen has focus and the chat log is scrolled to the bottom
 */
declare function ChatRoomNotificationNewMessageVisible(): boolean;
/**
 * Raise a notification for the new chat message if required
 * @param {Character} C - The character that sent the message
 * @param {string} msg - The text of the message
 * @returns {void} - Nothing
 */
declare function ChatRoomNotificationRaiseChatMessage(C: Character, msg: string): void;
/**
 * Resets any previously raised Chat Message or Chatroom Join notifications if required
 * @returns {void} - Nothing
 */
declare function ChatRoomNotificationReset(): void;
/**
 * Returns whether a notification should be raised for the character entering a chatroom
 * @param {OnlineCharacter} C - The character that entered the room
 * @returns {boolean} - Whether a notification should be raised
 */
declare function ChatRoomNotificationRaiseChatJoin(C: OnlineCharacter): boolean;
/**
 * Updates the chatroom with the player's stored chatroom data if needed (happens when entering a recreated chatroom for
 * the first time)
 * @returns {void} - Nothing
 */
declare function ChatRoomRecreate(): void;
/**
 * Checks whether or not the player's last chatroom data needs updating
 * @returns {void} - Nothing
 */
declare function ChatRoomCheckForLastChatRoomUpdates(): void;
/**
 * Determines whether or not the current chatroom data differs from the locally stored chatroom data
 * @returns {boolean} - TRUE if the stored chatroom data is different from the current chatroom data, FALSE otherwise
 */
declare function ChatRoomDataChanged(): boolean;
declare function ChatRoomRefreshFontSize(): void;
/**
 * Validates that the words said in the local chat are not breaking any forbidden words rule
 * @param {string} Message - The message typed by the player
 * @returns {boolean} - Returns FALSE if we must block the message from being sent
 */
declare function ChatRoomOwnerForbiddenWordCheck(Message: string): boolean;
/**
 * Returns TRUE if the owner presence rule is enforced for the current player
 * @param {LogNameType["OwnerRule"]} RuleName - The name of the rule to validate (BlockWhisper, BlockTalk, etc.)
 * @param {Character | null} Target - The target character
 * @returns {boolean} - TRUE if the rule is enforced
 */
declare function ChatRoomOwnerPresenceRule(RuleName: LogNameType["OwnerRule"], Target: Character | null): boolean;
/**
 * Replaces pronoun-related tags with the relevant text for the character
 * @param {Character} C - The character that the message key relates to
 * @param {string} key - Key for the dialog entry to use
 * @param {boolean} hideIdentity - Whether to hide details revealing the character's identity
 * @returns {CommonSubtituteSubstitution[]} - The replacement pronoun text for keywords in the original message
 */
declare function ChatRoomPronounSubstitutions(C: Character, key: string, hideIdentity: boolean): CommonSubtituteSubstitution[];
/**
 * Gets only the settings/configurable properties of a chat room.
 * @param {ServerChatRoomData} room
 * @returns {ChatRoomSettings}
 */
declare function ChatRoomGetSettings(room: ServerChatRoomData): ChatRoomSettings;
/**
 * Gets a character by MemberNumber or name or nickname
 * @param {string|number} spec
 * @returns {OnlineCharacter|null}
 */
declare function ChatRoomGetCharacter(spec: string | number): OnlineCharacter | null;
/**
 * Returns the currently running game in the room
 */
declare function ChatRoomGetGame(): ServerChatRoomGame | null;
/**
 * Returns the chatroom's current background
 * @returns {string}
 */
declare function ChatRoomGetBackgroundURL(): string;
