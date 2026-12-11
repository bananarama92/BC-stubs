/**
 * The duration temporary status message show up for, in ms
 * @type {number}
 */
declare var DialogTextDefaultDuration: number;
/**
 * The default color to use when applying items.
 * @type {null | HexColor}
 */
declare var DialogColorSelect: null | HexColor;
/**
 * The list of available items for the selected group.
 * @type {DialogInventoryItem[]}
 */
declare var DialogInventory: DialogInventoryItem[];
/**
 * The current page offset of the item list. Also used for activities.
 * @type {number}
 */
declare var DialogInventoryOffset: number;
/**
 * The duration temporary status message show up for, in ms
 * @type {HTMLInputElement | null}
 */
declare let DialogItemSearchBar: HTMLInputElement | null;
declare let DialogItemSearchBarAutoClose: boolean;
/**
 * The grid configuration for most item views (items, permissions, activities)
 * @type {CommonGenerateGridParameters}
 */
declare const DialogInventoryGrid: CommonGenerateGridParameters;
/**
 * The item currently selected in the Dialog and showing its extended screen.
 *
 * Note that in case this is a lock, the item being locked is available in {@link DialogFocusSourceItem}.
 * @type {Item|null}
 */
declare var DialogFocusItem: Item | null;
/** @type {Item|null} */
declare var DialogTightenLoosenItem: Item | null;
/**
 * The actual item being locked while the lock asset has its extended screen drawn.
 * @type {Item|null}
 */
declare var DialogFocusSourceItem: Item | null;
/**
 * The group + name of the selected item.
 * Only here so in case of emergency we can still unload the extended screen properly
 *
 * @type {string|null}
 */
declare var DialogFocusItemName: string | null;
/** @type {ReturnType<typeof setTimeout>} */
declare var DialogFocusItemColorizationRedrawTimer: ReturnType<typeof setTimeout>;
/**
 * The list of currently visible menu item buttons.
 * @type {DialogMenuButtonType[]}
 */
declare var DialogMenuButton: DialogMenuButtonType[];
/**
 * The dialog's current mode, what is currently shown.
 * @type {null | DialogMenuMode}
 */
declare var DialogMenuMode: null | DialogMenuMode;
/**
 * The group that was selected before we entered the expression coloring screen
 * @type {{mode: DialogMenuMode, group: AssetItemGroup} | null}
 */
declare var DialogExpressionPreviousMode: {
    mode: DialogMenuMode;
    group: AssetItemGroup;
} | null;
declare var DialogFacialExpressionsSelectedBlindnessLevel: number;
declare var DialogExtendedMessage: string;
/**
 * The list of available activities for the selected group.
 * @type {ItemActivity[]}
 */
declare var DialogActivity: ItemActivity[];
/** @satisfies {Record<string, DialogSortOrder>} */
declare var DialogSortOrder: {
    readonly Enabled: 1;
    readonly Equipped: 2;
    readonly BothFavoriteUsable: 3;
    readonly TargetFavoriteUsable: 4;
    readonly PlayerFavoriteUsable: 5;
    readonly Usable: 6;
    readonly TargetFavoriteUnusable: 7;
    readonly PlayerFavoriteUnusable: 8;
    readonly Unusable: 9;
    readonly Blocked: 10;
};
/**
 * The currently active self-menu.
 * @type {null | DialogSelfMenuName}
 */
declare var DialogSelfMenuSelected: null | DialogSelfMenuName;
declare var DialogLeaveDueToItem: boolean;
declare var DialogLentLockpicks: boolean;
/** @type {ScreenSpecifier | null} */
declare var DialogGamingReturnScreen: ScreenSpecifier | null;
declare var DialogButtonDisabledTester: RegExp;
/**
 * The attempted action that's leading the player to struggle.
 * @type {DialogStruggleActionType | null}
 */
declare let DialogStruggleAction: DialogStruggleActionType | null;
/**
 * The item we're struggling out of, or swapping from.
 * @type {Item | null}
 */
declare let DialogStrugglePrevItem: Item | null;
/**
 * The item we're swapping to.
 * @type {DialogInventoryItem | null}
 */
declare let DialogStruggleNextItem: DialogInventoryItem | null;
/** Whether we went through the struggle selection screen or went straight through. */
declare let DialogStruggleSelectMinigame: boolean;
/** @type {Map<string, string>} */
declare var PlayerDialog: Map<string, string>;
/** @type {FavoriteState[]} */
declare var DialogFavoriteStateDetails: FavoriteState[];
/**
 * The list of self-menu types available when clicking on yourself.
 *
 * The order of items in this list represents the menu iteration order as honored by the "view next page" spin button.
 * @type {readonly DialogSelfMenuName[]}
 */
declare var DialogSelfMenuOptions: readonly DialogSelfMenuName[];
/**
 * Namespace with {@link DialogLeaveFocusItem} helpers for setting up new screens.
 * @namespace
 */
declare var DialogLeaveFocusItemHandlers: {
    /**
     * Screen setup callbacks for after exiting the tighten/loosen menu; screen names are used as keys.
     * @type {Partial<Record<ScreenName, (item: Item) => void>>}
     */
    DialogTightenLoosenItem: Partial<Record<ScreenName, (item: Item) => void>>;
    /**
     * Screen setup callbacks for after exiting the extended item menu; screen names are used as keys.
     * @type {Partial<Record<ScreenName, (item: Item) => void>>}
     */
    DialogFocusItem: Partial<Record<ScreenName, (item: Item) => void>>;
};
/**
 * Returns character based on argument
 * @param {Character | "Player" | "CurrentCharacter"} C - The character to get; can be `"Player"` to get player or empty to get current
 * @returns {Character} - The actual character
 */
declare function DialogGetCharacter(C: Character | "Player" | "CurrentCharacter"): Character;
/**
 * Compares the player's reputation with a given value
 * @param {ReputationType} RepType - The name of the reputation to check
 * @param {number} Value - The value to compare
 * @returns {boolean} - Returns TRUE if a specific reputation type is less or equal than a given value
 */
declare function DialogReputationLess(RepType: ReputationType, Value: number): boolean;
/**
 * Compares the player's reputation with a given value
 * @param {ReputationType} RepType - The name of the reputation to check
 * @param {number} Value - The value to compare
 * @returns {boolean} - Returns TRUE if a specific reputation type is greater or equal than a given value
 */
declare function DialogReputationGreater(RepType: ReputationType, Value: number): boolean;
/**
 * Compares the player's money with a given amount
 * @param {number} Amount - The amount of money that must be met
 * @returns {boolean} - Returns TRUE if the player has enough money
 */
declare function DialogMoneyGreater(Amount: number): boolean;
/**
 * Changes a given player's account by a given amount
 * @param {number} Amount - The amount that should be charged or added to the player's account
 * @returns {void} - Nothing
 */
declare function DialogChangeMoney(Amount: number): void;
/**
 * Alters the current player's reputation by a given amount
 * @param {ReputationType} RepType - The name of the reputation to change
 * @param {number} Value - The value, the player's reputation should be altered by
 * @returns {void} - Nothing
 */
declare function DialogSetReputation(RepType: ReputationType, Value: number): void;
/**
 * Change the player's reputation progressively through dialog options (a reputation is easier to break than to build)
 * @param {ReputationType} RepType - The name of the reputation to change
 * @param {number} Value - The value, the player's reputation should be altered by
 * @returns {void} - Nothing
 */
declare function DialogChangeReputation(RepType: ReputationType, Value: number): void;
/**
 * Equips a specific item on the player from dialog
 * @param {AssetName} AssetName - The name of the asset that should be equipped
 * @param {AssetGroupName} AssetGroup - The name of the corresponding asset group
 * @returns {void} - Nothing
 */
declare function DialogWearItem(AssetName: AssetName, AssetGroup: AssetGroupName): void;
/**
 * Equips a random item from a given group to the player from dialog
 * @param {AssetGroupName} AssetGroup - The name of the asset group to pick from
 * @returns {void} - Nothing
 */
declare function DialogWearRandomItem(AssetGroup: AssetGroupName): void;
/**
 * Removes an item of a specific item group from the player
 * @param {AssetGroupName} AssetGroup - The item to be removed belongs to this asset group
 * @returns {void} - Nothing
 */
declare function DialogRemoveItem(AssetGroup: AssetGroupName): void;
/**
 * Releases a character from restraints
 * @param {"Player" | "CurrentCharacter" | Character} C - The character to be released.
 * Either the player (value: Player) or the current character (value: CurrentCharacter)
 * @returns {void} - Nothing
 */
declare function DialogRelease(C: "Player" | "CurrentCharacter" | Character): void;
/**
 * Strips a character naked and removes the restraints
 * @param {"Player" | "CurrentCharacter" | Character} C - The character to be stripped and released.
 * Either the player (value: Player) or the current character (value: CurrentCharacter)
 * @returns {void} - Nothing
 */
declare function DialogNaked(C: "Player" | "CurrentCharacter" | Character): void;
/**
 * Fully restrain a character with random items
 * @param {"Player" | "CurrentCharacter" | Character} C - The character to be restrained.
 * Either the player (value: Player) or the current character (value: CurrentCharacter)
 * @returns {void} - Nothing
 */
declare function DialogFullRandomRestrain(C: "Player" | "CurrentCharacter" | Character): void;
/**
 * Checks, if a specific log has been registered with the player
 * @template {LogGroupType} T
 * @param {LogNameType[T]} LogType - The name of the log to search for
 * @param {T} LogGroup - The name of the log group
 * @returns {boolean} - Returns true, if a specific log is registered
 */
declare function DialogLogQuery<T extends LogGroupType>(LogType: LogNameType[T], LogGroup: T): boolean;
/**
 * Sets the AllowItem flag on the current character
 * @param {string} Allow - The flag to set. Either "TRUE" or "FALSE"
 */
declare function DialogSetAllowItem(Allow: string): void;
/**
 * Returns the value of the AllowItem flag of a given character
 * @param {"Player" | "CurrentCharacter" | Character} C - The character whose flag should be returned.
 * Either the player (value: Player) or the current character (value: CurrentCharacter)
 * @returns {boolean} - The value of the given character's AllowItem flag
 */
declare function DialogAllowsItem(C: "Player" | "CurrentCharacter" | Character): boolean;
/**
 * Returns TRUE if no item can be used by the player on the current character because of the map distance
 * @returns {boolean} - TRUE if distance is too far (more than 1 tile)
 * @deprecated
 */
declare function DialogDontAllowItemDistance(): boolean;
/**
 * Determines if the given character is kneeling
 * @param {"Player" | "CurrentCharacter" | Character} C - The character to check
 * Either the player (value: Player) or the current character (value: CurrentCharacter)
 * @returns {boolean} - Returns true, if the given character is kneeling
 */
declare function DialogIsKneeling(C: "Player" | "CurrentCharacter" | Character): boolean;
/**
 * Determines if the player is owned by the current character
 * @returns {boolean} - Returns true, if the player is owned by the current character, false otherwise
 */
declare function DialogIsOwner(): boolean;
/**
 * Determines, if the current character is the player's lover
 * @returns {boolean} - Returns true, if the current character is one of the player's lovers
 */
declare function DialogIsLover(): boolean;
/**
 * Determines if the current character is owned by the player
 * @returns {boolean} - Returns true, if the current character is owned by the player, false otherwise
 */
declare function DialogIsProperty(): boolean;
/**
 * Checks, if a given character is currently restrained
 * @param {"Player" | "CurrentCharacter" | Character} C - The character to check.
 * Either the player (value: Player) or the current character (value: CurrentCharacter)
 * @returns {boolean} - Returns true, if the given character is wearing restraints, false otherwise
 */
declare function DialogIsRestrained(C: "Player" | "CurrentCharacter" | Character): boolean;
/**
 * Checks, if a given character is currently blinded
 * @param {"Player" | "CurrentCharacter" | Character} C - The character to check.
 * Either the player (value: Player) or the current character (value: CurrentCharacter)
 * @returns {boolean} - Returns true, if the given character is blinded, false otherwise
 */
declare function DialogIsBlind(C: "Player" | "CurrentCharacter" | Character): boolean;
/**
 * Checks, if a given character is currently wearing a vibrating item
 * @param {"Player" | "CurrentCharacter" | Character} C - The character to check.
 * Either the player (value: Player) or the current character (value: CurrentCharacter)
 * @returns {boolean} - Returns true, if the given character is wearing a vibrating item, false otherwise
 */
declare function DialogIsEgged(C: "Player" | "CurrentCharacter" | Character): boolean;
/**
 * Checks, if a given character is able to change her clothes
 * @param {"Player" | "CurrentCharacter" | Character} C - The character to check.
 * Either the player (value: Player) or the current character (value: CurrentCharacter)
 * @returns {boolean} - Returns true, if the given character is able to change clothes, false otherwise
 */
declare function DialogCanInteract(C: "Player" | "CurrentCharacter" | Character): boolean;
/**
 * Sets a new pose for the given character
 * @param {"Player" | "CurrentCharacter"} C - The character whose pose should be altered.
 * Either the player (value: Player) or the current character (value: CurrentCharacter)
 * @param {null | AssetPoseName} [NewPose] - The new pose, the character should take.
 * Can be omitted to bring the character back to the standing position.
 * @returns {void} - Nothing
 */
declare function DialogSetPose(C: "Player" | "CurrentCharacter", NewPose?: null | AssetPoseName): void;
/**
 * Checks, whether a given skill of the player is greater or equal a given value
 * @param {SkillType} SkillType - Name of the skill to check
 * @param {number} Value - The value, the given skill must be compared to
 * @returns {boolean} - Returns true if a specific skill is greater or equal than a given value
 */
declare function DialogSkillGreater(SkillType: SkillType, Value: number): boolean;
/**
 * Checks, if a given item is available in the player's inventory
 * @param {AssetName} InventoryName
 * @param {AssetGroupName} InventoryGroup
 * @returns {boolean} - Returns true, if the item is available, false otherwise
 */
declare function DialogInventoryAvailable(InventoryName: AssetName, InventoryGroup: AssetGroupName): boolean;
/**
 * Checks, if the player is the administrator of the current chat room
 * @returns {boolean} - Returns true, if the player belongs to the group of administrators for the current char room false otherwise
 */
declare function DialogChatRoomPlayerIsAdmin(): boolean;
/**
 * Checks, if a safe word can be used.
 * @returns {boolean} - Returns true, if the player is currently within a chat room
 */
declare function DialogChatRoomCanSafeword(): boolean;
/**
 * Checks if the player is currently owned.
 * @returns {boolean} - Returns true, if the player is currently owned by an online player (not in trial)
 */
declare function DialogCanViewRules(): boolean;
/**
 * Checks if the has enough GGTS minutes to spend on different activities, for GGTS level 6 and up
 * @param {number} Minute - The number of minutes to compare
 * @returns {boolean} - TRUE if the player has enough minutes
 */
declare function DialogGGTSMinuteGreater(Minute: number): boolean;
/**
 * Checks if the player can spend GGTS minutes on herself, for GGTS level 6 and up
 * @returns {boolean} - TRUE if the player has enough minutes
 */
declare function DialogGGTSCanSpendMinutes(): boolean;
/**
 * The player can ask GGTS for specific actions at level 6, requiring minutes as currency
 * @param {GGTSTask | "MoneyForMinutes" | "GetHelmet"} Action - The action to trigger
 * @param {string} Minute - The number of minutes to spend
 * @returns {void}
 */
declare function DialogGGTSAction(Action: GGTSTask | "MoneyForMinutes" | "GetHelmet", Minute: string): void;
/**
 * Checks if the player can beg GGTS to unlock the room
 * @returns {boolean} - TRUE if GGTS can unlock
 */
declare function DialogGGTSCanUnlock(): boolean;
/**
 * Checks if the player can get the GGTS helmet, only available from GGTS
 * @returns {boolean} - TRUE if GGTS can unlock
 */
declare function DialogGGTSCanGetHelmet(): boolean;
/**
 * Nurses can do special GGTS interactions with other players
 * @returns {boolean} - TRUE if the player is a nurse in a GGTS room
 */
declare function DialogCanStartGGTSInteractions(): boolean;
declare function DialogIsMaid(): boolean;
declare function DialogIsHeadMaid(): boolean;
/**
 * Nurses can ask GGTS for specific interactions with other players
 * @param {string} Interaction - The interaction to trigger
 * @returns {void}
 * @deprecated
 */
declare function DialogGGTSInteraction(Interaction: string): void;
/**
 * Checks the prerequisite for a given dialog
 * @param {DialogLine} dialog - The dialog to check
 * @returns {boolean} - Returns true, if the prerequisite is met, false otherwise
 */
declare function DialogPrerequisite(dialog: DialogLine): boolean;
/**
 * Checks if the player can play VR games
 * @returns {boolean} - Whether or not the player is wearing a VR headset with Gaming type
 */
declare function DialogHasGamingHeadset(): boolean;
/**
 * Checks if the player can play VR games
 * @returns {boolean} - Whether or not the player is wearing a VR headset with Gaming type
 */
declare function DialogHasGamingHeadsetReady(): boolean;
/**
 * Checks if the player can watch VR games
 * @returns {boolean} - Whether or not the player is wearing a VR headset with Gaming type
 */
declare function DialogCanWatchKinkyDungeon(): boolean;
/**
 * Starts the kinky dungeon game
 * @returns {void}
 */
declare function DialogStartKinkyDungeon(): void;
/**
 * Return to previous room
 * @returns {SafePromise<void>}
 */
declare function DialogEndKinkyDungeon(): SafePromise<void>;
/**
 * Checks whether the player has a key for the item
 * @param {Character} C - The character on whom the item is equipped
 * @param {Item} item - The item that should be unlocked
 * @returns {boolean} - Returns true, if the player can unlock the given item with a key, false otherwise
 */
declare function DialogHasKey(C: Character, item: Item): boolean;
/**
 * Checks whether the player is able to unlock the provided item on the provided character
 * @param {Character} C - The character on whom the item is equipped
 * @param {Item} item - The item that should be unlocked
 * @returns {boolean} - Returns true, if the player can unlock the given item, false otherwise
 */
declare function DialogCanUnlock(C: Character, item: Item): boolean;
/**
 * Checks whether we can lockpick a lock.
 * @param {Character} C
 * @param {Item} Item
 * @returns {boolean}
 */
declare function DialogCanPickLock(C: Character, Item: Item): boolean;
/**
 * Checks whether we can lockpick a lock and return an appropriate dialog key.
 * `"PickLock"` will be returned if the lock can be picked.
 * @param {Character} C
 * @param {Item} Item
 * @returns {`PickLock${PickLockAvailability}`}
 */
declare function DialogGetPickLockDialog(C: Character, Item: Item): `PickLock${PickLockAvailability}`;
/**
 * Checks whether we can access a lock.
 *
 * This function is used to enable the locked submenu
 *
 * @param {Character} C - The character wearing the lock
 * @param {Item} Item - The locked item to inspect
 * @returns {boolean}
 */
declare function DialogCanCheckLock(C: Character, Item: Item): boolean;
/**
 * Some specific screens like the movie studio cannot allow the player to use items on herself, return FALSE if it's the case
 * @returns {boolean} - Returns TRUE if we allow using items
 */
declare function DialogAllowItemScreenException(): boolean;
/**
 * Returns the character's dialog intro
 * @param {Character} C - The target character in question
 * @returns {string} - The name of the current dialog, if such a dialog exists, any empty string otherwise
 */
declare function DialogIntro(C: Character): string;
/**
 * Generic dialog function to leave conversation. De-initializes global variables and reverts the
 * FocusGroup of the player and the current character to null
 * @param {null | DialogLeave.Options} options - Further customization options
 * @returns {void} - Nothing
 */
declare function DialogLeave(options?: null | DialogLeave.Options): void;
/**
 * Generic dialog function to remove a piece of the conversation that's already done
 * @returns {void} - Nothing
 */
declare function DialogRemove(): void;
/**
 * Generic dialog function to remove any dialog from a specific group
 * @param {string} GroupName - All dialog options are removed from this group
 * @returns {void} - Nothing
 */
declare function DialogRemoveGroup(GroupName: string): void;
/**
 * Performs a "Back" action through the menu "stack".
 */
declare function DialogMenuBack(): void;
/**
 * Returns whether the current mode shows items.
 * @deprecated
 */
declare function DialogModeShowsInventory(): boolean | null;
/**
 * Helper used to check whether the player is in the Appearance screen
 */
declare function DialogIsInWardrobe(): boolean;
/**
 * Leaves the item menu for both characters.
 *
 * This exits the item-selecting UI and switches back to the current character's dialog options.
 *
 * @returns {void} - Nothing
 */
declare function DialogLeaveItemMenu(): void;
/**
 * Leaves the item menu of the focused item (be it the extended item- or tighten/loosen menu) and
 * perform any screen-specific setup for {@link CurrentScreen}.
 * @see {@link DialogLeaveFocusItemHandlers} Namespace with helper functions for setting up new screens
 * @param {boolean} allowModeChange - Whether to allow automatic changes to the `items` dialog mode.
 * Should be set to `false` if any immediate subsequent mode changes or full exits are planned
 */
declare function DialogLeaveFocusItem(allowModeChange?: boolean): void;
/**
 * Adds the item in the dialog list
 * @param {Character} C - The character the inventory is being built for
 * @param {Item} item - The item to be added to the inventory
 * @param {boolean} isWorn - Should be true, if the item is currently being worn, false otherwise
 * @param {DialogSortOrder} [sortOrder] - Defines where in the inventory list the item is sorted
 * @param {CraftingItem} [craft]
 * @returns {void} - Nothing
 */
declare function DialogInventoryAdd(C: Character, item: Item, isWorn: boolean, sortOrder?: DialogSortOrder, craft?: CraftingItem): void;
/**
 * Creates an individual item for the dialog inventory list
 * @param {Character} C - The character the inventory is being built for
 * @param {Item} item - The item to be added to the inventory
 * @param {boolean} isWorn - Should be true if the item is currently being worn, false otherwise
 * @param {DialogSortOrder} [sortOrder] - Defines where in the inventory list the item is sorted
 * @param {CraftingItem} [craft]
 * @returns {DialogInventoryItem} - The inventory item
 */
declare function DialogInventoryCreateItem(C: Character, item: Item, isWorn: boolean, sortOrder?: DialogSortOrder, craft?: CraftingItem): DialogInventoryItem;
/**
 * Returns settings for an item based on whether the player and target have favorited it, if any
 * @param {Character} C - The targeted character
 * @param {Asset} asset - The asset to check favorite settings for
 * @param {string | null} [type] - The type of the asset to check favorite settings for
 * @returns {FavoriteState} - The details to use for the asset
 */
declare function DialogGetFavoriteStateDetails(C: Character, asset: Asset, type?: string | null): FavoriteState;
/**
 * Return icons representing the asset's current lock state
 * @param {Item} item
 * @param {boolean} isWorn
 */
declare function DialogGetLockIcon(item: Item, isWorn: boolean): InventoryIcon[];
/**
 * Returns a list of icons associated with the asset
 * @param {Asset} asset - The asset to get icons for
 * @returns {InventoryIcon[]} - A list of icon names
 */
declare function DialogGetAssetIcons(asset: Asset): InventoryIcon[];
/**
 * Namespace with functions for getting inventory icons (see {@link DialogEffectIcons.GetIcons})
 * @namespace
 */
declare const DialogEffectIcons: {
    /**
     * Return icons for each "interesting" effect on the item.
     * @param {Item} item
     * @returns {InventoryIcon[]} - A list of icon names.
     */
    readonly GetIcons: (item: Item) => InventoryIcon[];
    /** @type {(effects: Iterable<EffectName>, craftEffect?: Partial<Record<CraftingPropertyType, number>>) => InventoryIcon[]} */
    readonly GetEffectIcons: (effects: Iterable<EffectName>, craftEffect?: Partial<Record<CraftingPropertyType, number>>) => InventoryIcon[];
    /** @type {(effect: EffectName, craftEffect?: Partial<Record<CraftingPropertyType, number>>) => null | InventoryIcon} */
    readonly _GetGagIcon: (effect: EffectName, craftEffect?: Partial<Record<CraftingPropertyType, number>>) => null | InventoryIcon;
    /** @type {(effect: EffectName, craftEffect?: Partial<Record<CraftingPropertyType, number>>) => null | InventoryIcon} */
    readonly _GetBlindIcon: (effect: EffectName, craftEffect?: Partial<Record<CraftingPropertyType, number>>) => null | InventoryIcon;
    /** @type {(effect: EffectName, craftEffect?: Partial<Record<CraftingPropertyType, number>>) => null | InventoryIcon} */
    readonly _GetDeafIcon: (effect: EffectName, craftEffect?: Partial<Record<CraftingPropertyType, number>>) => null | InventoryIcon;
    /** @type {(level: number) => null | InventoryIcon} */
    readonly _DeafLevelToIcon: (level: number) => null | InventoryIcon;
    /** @type {(level?: number) => null | InventoryIcon} */
    readonly _GagLevelToIcon: (level?: number) => null | InventoryIcon;
    /** @type {(level?: number) => null | InventoryIcon} */
    readonly _BlindLevelToIcon: (level?: number) => null | InventoryIcon;
};
/**
 * Some special screens can always allow you to put on new restraints. This function determines, if this is possible
 * @returns {boolean} - Returns trues, if it is possible to put on new restraints.
 */
declare function DialogAlwaysAllowRestraint(): boolean;
/**
 * Checks whether the player can use a remote on the given character and item
 * @param {Character} C - the character that the item is equipped on
 * @param {Item} Item - the item to check for remote usage against
 * @returns {VibratorRemoteAvailability} - Returns the status of remote availability: Available, NoRemote, NoLoversRemote, RemotesBlocked, CannotInteract, NoAccess, InvalidItem
 */
declare function DialogCanUseRemoteState(C: Character, Item: Item): VibratorRemoteAvailability;
/**
 * Checks whether the player can color the given item on the given character
 * @param {Character} C - The character on whom the item is equipped
 * @param {Item} Item - The item to check the player's ability to color against
 * @returns {boolean} - TRUE if the player is able to color the item, FALSE otherwise
 */
declare function DialogCanColor(C: Character, Item: Item): boolean;
/**
 * Checks whether a lock can be inspected while blind.
 * @param {Item} Item - The locked item
 * @returns {boolean}
 */
declare function DialogCanInspectLock(Item: Item): boolean;
/**
 * Builds the possible dialog activity options based on the character settings
 * @param {Character} C - The character for which to build the activity dialog options
 * @param {boolean} reload - Perform a {@link DialogMenu.Reload} hard reset of the active `activities` mode
 * @returns {void} - Nothing
 */
declare function DialogBuildActivities(C: Character, reload?: boolean): void;
/**
 * Build the buttons in the top menu
 * @param {Character} C - The character for whom the dialog is prepared
 * @returns {void} - Nothing
 */
declare function DialogMenuButtonBuild(C: Character): void;
/**
 * Sort the inventory list by the global variable SortOrder (a fixed number & current language description)
 * @returns {void} - Nothing
 */
declare function DialogInventorySort(): void;
/**
 * Returns TRUE if the crafted item can be used on a character, validates for owners and lovers
 * @param {Character} C - The character whose inventory must be built
 * @param {CraftingItem} Craft - The crafting properties of the item
 * @param {Asset} A - The items asset
 * @returns {boolean} - TRUE if we can use it
 */
declare function DialogCanUseCraftedItem(C: Character, Craft: CraftingItem, A: Asset): boolean;
/**
 * Returns TRUE if the player can use owner locks on the target character
 * @param {Character} target - The target to (potentially) lock
 * @returns {boolean} - TRUE if the player can use owner locks on the target, FALSE otherwise
 */
declare function DialogCanUseOwnerLockOn(target: Character): boolean;
/**
 * Returns TRUE if the player can use lover locks on the target character
 * @param {Character} target - The target to (potentially) lock
 * @returns {boolean} - TRUE if the player can use lover locks on the target, FALSE otherwise
 */
declare function DialogCanUseLoverLockOn(target: Character): boolean;
/**
 * Returns TRUE if the player can use family locks on the target character
 * @param {Character} target - The target to (potentially) lock
 * @returns {boolean} - TRUE if the player can use family locks on the target, FALSE otherwise
 */
declare function DialogCanUseFamilyLockOn(target: Character): boolean;
/**
 * Build the inventory listing for the dialog which is what's equipped,
 * the player's inventory and the character's inventory for that group
 * @param {Character} C - The character whose inventory must be built
 * @param {AssetGroup} focusGroup - The group whose inventory to build
 * @param {boolean} [resetOffset] - The offset to be at, if specified.
 * @param {boolean} [locks] - If TRUE we build a list of locks instead.
 * @param {boolean} reload - Perform a {@link DialogMenu.Reload} hard reset of the active `items`, `locking` or `permissions` mode
 * @returns {void} - Nothing
 */
declare function DialogInventoryBuild(C: Character, focusGroup: AssetGroup, resetOffset?: boolean, locks?: boolean, reload?: boolean): void;
/**
 * Create a stringified list of the group and the assets currently in the dialog inventory
 * @param {Character} C - The character the dialog inventory has been built for
 * @returns {string} - The list of assets as a string
 * @deprecated
 */
declare function DialogInventoryStringified(C: Character): string;
/**
 * Loads expressions from a slot
 * @param {number} Slot - Index of saved expression (0 to 4)
 */
declare function DialogFacialExpressionsLoad(Slot: number): void;
/**
 * Builds the savedexpressions menu previews.
 * @returns {(null | Character)[]} - the created preview characters
 */
declare function DialogBuildSavedExpressionsMenu(): (null | Character)[];
/**
 * Whether we can enter search mode
 * @returns {boolean}
 */
declare function DialogAllowSearchMode(): boolean;
/**
 * Exit from the search mode
 * @param {Character} C - Character
 */
declare function DialogExitSearchMode(C: Character): void;
/**
 * Enter search mode
 * @param {Character} C - The character we're searching items on
 * @param {string | undefined} input - The search string we're looking for
 */
declare function DialogEnterItemsSearchMode(C: Character, input?: string | undefined): void;
/**
 * Handles the Click events in the Dialog Screen
 * @returns {boolean} - Whether a button was clicked
 */
declare function DialogMenuButtonClick(): boolean;
/**
 * Publishes the item action to the local chat room or the dialog screen
 * @param {Character} C - The character who is the actor in this action
 * @param {string} Action - The action performed
 * @param {Item} ClickItem - The item that is used
 * @returns {void} - Nothing
 */
declare function DialogPublishAction(C: Character, Action: string, ClickItem: Item): void;
/**
 * Returns TRUE if the clicked item can be processed, make sure it's not the same item as the one already used
 * @param {Item} CurrentItem - The item currently equipped
 * @param {Item} ClickItem - The clicked item
 * @returns {boolean} - TRUE when we can process
 */
declare function DialogAllowItemClick(CurrentItem: Item, ClickItem: Item): boolean;
/**
 * Handles `permissions`-mode clicks on an item
 * @param {DialogInventoryItem} ClickItem - The item that is clicked
 * @param {null | Item} CurrentItem
 * @returns {ItemPermissionMode} - Nothing
 */
declare function DialogPermissionsClick(ClickItem: DialogInventoryItem, CurrentItem?: null | Item): ItemPermissionMode;
/**
 * Handles `locking`-mode clicks on an item
 * @param {DialogInventoryItem} ClickedLock - The item that is clicked
 * @param {Character} C
 * @param {null | Item} CurrentItem
 */
declare function DialogLockingClick(ClickedLock: DialogInventoryItem, C: Character, CurrentItem?: null | Item): void;
/**
 * Handles `items`-mode clicks on an item
 * @param {DialogInventoryItem} ClickItem - The item that is clicked
 * @param {Character} C - The target character
 * @param {null | Item} CurrentItem - The equipped item (if any)
 */
declare function DialogItemClick(ClickItem: DialogInventoryItem, C: Character, CurrentItem?: null | Item): void;
/**
 *
 * @param {Character} C
 * @param {ItemActivity} clickedActivity
 * @param {null | Item} equippedItem
 */
declare function DialogActivityClick(C: Character, clickedActivity: ItemActivity, equippedItem: null | Item): void;
/**
 * Toggle permission of an item in the dialog inventory list
 * @param {DialogInventoryItem} item
 * @param {boolean} worn - True if the player is changing permissions for an item they're wearing
 * @returns {ItemPermissionMode} The new item permission
 */
declare function DialogInventoryTogglePermission(item: DialogInventoryItem, worn: boolean): ItemPermissionMode;
/**
 * Changes the dialog mode and perform the initial setup.
 *
 * @param {DialogMenuMode} mode The new mode for the dialog.
 * @param {boolean} reset Whether to reset the mode back to its defaults
 */
declare function DialogChangeMode(mode: DialogMenuMode, reset?: boolean): void;
/**
 * Change the given character's focused group.
 * @param {Character} C - The character to change the focus of.
 * @param {AssetItemGroup|string|null} Group - The group that should gain focus. `null` deselects the current group
 */
declare function DialogChangeFocusToGroup(C: Character, Group: AssetItemGroup | string | null): void;
/**
 * Handles the click in the dialog screen
 * @type {MouseEventListener}
 */
declare function DialogClick(event: PointerEvent): void;
/** @type {ScreenResizeHandler} */
declare function DialogResize(load: boolean): void;
/**
 * Returns whether the clicked co-ordinates are inside the asset zone
 * @param {Character} C - The character the click is on
 * @param {RectTuple} Zone - The 4 part array of the rectangular asset zone on the character's body: [X, Y, Width, Height]
 * @param {number} Zoom - The amount the character has been zoomed
 * @param {number} X - The X co-ordinate of the click
 * @param {number} Y - The Y co-ordinate of the click
 * @param {number} HeightRatio - The displayed height ratio of the character
 * @returns {boolean} - If TRUE the click is inside the zone
 */
declare function DialogClickedInZone(C: Character, Zone: RectTuple, Zoom: number, X: number, Y: number, HeightRatio: number): boolean;
/**
 * Return the co-ordinates and dimensions of the asset group zone as it appears on screen
 * @param {Character} C - The character the zone is calculated for
 * @param {readonly [number, number, number, number]} Zone - The 4 part array of the rectangular asset zone: [X, Y, Width, Height]
 * @param {number} X - The starting X co-ordinate of the character's position
 * @param {number} Y - The starting Y co-ordinate of the character's position
 * @param {number} Zoom - The amount the character has been zoomed
 * @param {number} HeightRatio - The displayed height ratio of the character
 * @returns {[number, number, number, number]} - The 4 part array of the displayed rectangular asset zone: [X, Y, Width, Height]
 */
declare function DialogGetCharacterZone(C: Character, Zone: readonly [number, number, number, number], X: number, Y: number, Zoom: number, HeightRatio: number): [number, number, number, number];
/**
 * Finds and sets the next available character sub menu.
 * @returns {void} - Nothing
 */
declare function DialogFindNextSubMenu(): void;
/**
 * Finds and set an available character sub menu.
 * @param {DialogSelfMenuName} MenuName - The name of the sub menu, see DialogSelfMenuOptions.
 * @param {boolean} force - Whether to check availability of the menu first.
 * @returns {boolean} - True, when the sub menu is found and available and was switched to. False otherwise and nothing happened.
 */
declare function DialogFindSubMenu(MenuName: DialogSelfMenuName, force?: boolean): boolean;
/**
 * Finds and sets a facial expression group. The expression sub menu has to be already opened.
 * @param {ExpressionGroupName} ExpressionGroup - The name of the expression group, see XXX.
 * @returns {boolean} True, when the expression group was found and opened. False otherwise and nothing happens.
 */
declare function DialogFindFacialExpressionMenuGroup(ExpressionGroup: ExpressionGroupName): boolean;
/**
 * Displays the given text for 5 seconds
 * @param {string} status - The text to be displayed
 * @param {number} [timer] - the number of milliseconds to display the message for
 * @param {null | { asset?: Asset | null, group?: AssetGroup | null, C?: Character | null }} [replace] - Attempt to perform replacements within the `status` text
 * @param {string | null} [id]
 * @returns {void} - Nothing
 */
declare function DialogSetStatus(status: string, timer?: number, replace?: null | {
    asset?: Asset | null;
    group?: AssetGroup | null;
    C?: Character | null;
}, id?: string | null): void;
/**
 * Timer handler for managing timed dialog statuses.
 * @param {Element} elem - The relevant `span.dialog-status` element
 * @satisfies {TimerHandler}
 */
declare function DialogStatusTimerHandler(elem: Element): void;
/** Clears the current status message. */
declare function DialogStatusClear(): void;
/**
 * Shows the extended item menu for a given item, if possible.
 * Therefore a dynamic function name is created and then called.
 * @param {Item} Item - The item the extended menu should be shown for
 * @param {Item} [SourceItem] - The source of the extended menu
 * @returns {void} - Nothing
 */
declare function DialogExtendItem(Item: Item, SourceItem?: Item): void;
/**
 * Shows the tighten/loosen item menu for a given item, if possible.
 * @param {Item} Item - The item to open the menu for
 * @returns {void} - Nothing
 */
declare function DialogSetTightenLoosenItem(Item: Item): void;
/**
 * Validates that the player is allowed to change the item color and swaps it on the fly
 * @param {Character} C - The player who wants to change the color
 * @param {BCColor} Color - The new color in the format "#rrggbb"
 * @returns {void} - Nothing
 */
declare function DialogChangeItemColor(C: Character, Color: BCColor): void;
/**
 * Returns the button image name for a dialog menu button based on the button name.
 * @param {DialogMenuButtonType} ButtonName - The menu button name
 * @param {Item | null} FocusItem - The focused item
 * @returns {string} - The button image name
 */
declare function DialogGetMenuButtonImage(ButtonName: DialogMenuButtonType, FocusItem: Item | null): string;
/**
 * Returns the background color of a dialog menu button based on the button name.
 * @param {DialogMenuButtonType | AppearanceMenuButtonType} ButtonName - The menu button name
 * @returns {string} - The background color that the menu button should use
 */
declare function DialogGetMenuButtonColor(ButtonName: DialogMenuButtonType | AppearanceMenuButtonType): string;
/**
 * Determines whether or not a given dialog menu button should be disabled based on the button name.
 * @param {DialogMenuButtonType | AppearanceMenuButtonType} ButtonName - The menu button name
 * @returns {boolean} - TRUE if the menu button should be disabled, FALSE otherwise
 */
declare function DialogIsMenuButtonDisabled(ButtonName: DialogMenuButtonType | AppearanceMenuButtonType): boolean;
/**
 * Abstract base class for a simplistic DOM subscreen with three-ish components:
 * - A menubar with a set of buttons which are generally heterogeneous in function (_e.g._ perform arbitrary, unrelated task #1, #2 or #3)
 * - A status message of some sort
 * - A grid with some type of misc element, generally a set of buttons homogeneous in function (e.g. equip item #1, #2 or #3). See below for more details.
 *
 * Grid button clicks
 * ------------------
 * Grid button clicks in the {@link ids|ids.grid}-referenced element generally involve the following four steps:
 * 1) The click listener (see {@link eventListeners|eventListeners._ClickButton}) performs some basic generic validation, like checking whether the character has been initialized.
 *    A validation failure is considered an internal error, and will lead to a premature termination of the click event.
 * 2) The click listener retrieves some type of underlying object associated with the grid button, like an item or activity (see {@link _GetClickedObject}).
 * 3) The click listener performs more extensive, subscreen-/class-specific validation (see {@link GetClickStatus}), like checking whether an item has not been blacklisted.
 *    A validation failure here will trigger a soft reload, updating the status message and re-evaluating the enabled/disabled state of _all_ pre-existing grid buttons.
 * 4) The click listener finally performs a subscreen-/class-specific action based on the grid button click, like equipping an item (see {@link _ClickButton}).
 *
 * Parameters
 * ----------
 * @abstract
 * @template {string} [ModeType=string] - The name of the mode associated with this instance (_e.g._ {@link DialogMenuMode})
 * @template [ClickedObj=any] - The underlying item or activity object of the clicked grid buttons (if applicable)
 * @template {DialogMenu.InitProperties} [PropType=DialogMenu.InitProperties] - Properties as initialized by {@link Init}
 * @extends {ScreenFunctions}
 */
declare class DialogMenu<ModeType extends string = string, ClickedObj = any, PropType extends DialogMenu.InitProperties = DialogMenu.InitProperties> {
    /**
     * An object containing all DOM element IDs referenced in the {@link DialogMenu} subclass.
     * @abstract
     * @readonly
     * @type {Readonly<Record<string, string> & { root: string, status?: string, grid?: string, paginate?: string, icon?: string, menubar?: string }>}
     */
    readonly ids: Readonly<Record<string, string> & {
        root: string;
        status?: string;
        grid?: string;
        paginate?: string;
        icon?: string;
        menubar?: string;
    }>;
    /**
     * A list of all init property names as supported by this class.
     * Represents the set of keys that will be stored in {@link _initProperties}
     * @readonly
     * @abstract
     * @type {readonly (keyof PropType)[]}
     */
    readonly _initPropertyNames: readonly (keyof PropType)[];
    /**
     * An object for storing all of this classes init properties.
     *
     * Subclasses _should_ generally implement a public getter/setter interface for safely manipulating each property stored herein.
     * @type {null | PropType}
     */
    _initProperties: null | PropType;
    /**
     * An object containing all event listeners referenced in the {@link DialogMenu} subclass.
     * @readonly
     * @satisfies {Record<string, (this: HTMLElement, ev: Event) => any>}
     */
    readonly eventListeners: {
        /**
         * @type {(this: HTMLButtonElement, ev: PointerEvent) => null | string}
         * @returns {string | null} A status message if an _unexpected_ error is encountered and null otherwise
         */
        _ClickButton: (this: HTMLButtonElement, ev: PointerEvent) => null | string;
        /**
         * @type {(this: HTMLButtonElement, ev: PointerEvent) => null | string}
         * @returns {string | null} A status message if an _expected_ error is encountered and null otherwise
         */
        _ClickDisabledButton: (this: HTMLButtonElement, ev: PointerEvent) => null | string;
        /**
         * See {@link DialogMenu.KeyDown}
         * @type {(this: HTMLButtonElement, ev: PointerEvent) => void}
         */
        _ClickPaginatePrev: (this: HTMLButtonElement, ev: PointerEvent) => void;
        /**
         * See {@link DialogMenu.KeyDown}
         * @type {(this: HTMLButtonElement, ev: PointerEvent) => void}
         */
        _ClickPaginateNext: (this: HTMLButtonElement, ev: PointerEvent) => void;
        /**
         * Provide more consistent mouse wheel scroll behavior by using browser-independent increments.
         * @type {(this: HTMLDivElement, event: WheelEvent) => void}
         */
        _WheelGrid: (this: HTMLDivElement, event: WheelEvent) => void;
    };
    /**
     * The name of the mode associated with this instance (see {@link DialogMenuMode}).
     * @readonly
     * @type {ModeType}
     */
    readonly mode: ModeType;
    /**
     * An object mapping IDs to {@link DialogMenu.GetClickStatus} helper functions.
     * Used for evaluating the error statuses of item clicks.
     *
     * Additional checks can be freely added here.
     * @abstract
     * @readonly
     * @type {Record<string, DialogMenu<string, ClickedObj>["GetClickStatus"]>}
     */
    readonly clickStatusCallbacks: Record<string, DialogMenu<string, ClickedObj>["GetClickStatus"]>;
    /**
     * See {@link DialogMenu.shape}
     * @private
     * @type {null | RectTuple}
     */
    private _shape;
    /**
     * Get or set the position & shape of the current subscreen as defined by the root element.
     *
     * Performs a {@link DialogMenu.Resize} if a new shape is assigned.
     */
    get shape(): RectTuple | null;
    set shape(value: RectTuple | null);
    /**
     * The default position & shape of the current subscreen as defined by the root element.
     *
     * See {@link DialogMenu.shape}.
     * @readonly
     * @type {Readonly<RectTuple>}
     */
    readonly defaultShape: Readonly<RectTuple>;
    /**
     * Get or set the currently selected character.
     *
     * Performs a hard {@link DialogMenu.Reload} if a new character is assigned.
     * @type {null | PropType["C"]}
     */
    get C(): null | PropType["C"];
    set C(value: null | PropType["C"]);
    /**
     * Get or set the currently selected group.
     *
     * Performs a hard {@link DialogMenu.Reload} if a new focus group is assigned.
     * @type {null | AssetGroup}
     */
    get focusGroup(): null | AssetGroup;
    /**
     * A set with the numeric IDs of to-be run reloads.
     * See {@link DialogMenu.Reload}
     * @private
     * @readonly
     * @type {Set<number>}
     */
    private readonly _reloadQueue;
    /**
     * The highest reload ID currently in use.
     * See {@link DialogMenu.Reload}
     * @private
     * @type {number}
     */
    private _reloadHighestID;
    /**
     * Promise object for queuing reloads, ensuring that they are run consecutively rather than concurrently if multiple calls are invoked (near) simultaneously.
     * See {@link DialogMenu.Reload}
     * @private
     * @type {Promise<boolean>}
     */
    private _reloadPromise;
    /**
     * @param {ModeType} mode The name of the mode associated with this instance
     */
    constructor(mode: ModeType);
    /**
     * Initialize the {@link DialogMenu} subscreen.
     *
     * Serves as a {@link ScreenLoadHandler} wrapper with added parameters.
     * @param {PropType} properties The to be initialized character and any other properties
     * @param {null | { shape?: RectTuple }} style Misc styling for the subscreen
     * @returns {null | HTMLDivElement} The div containing the dialog subscreen root element or `null` if the screen failed to initialize
     */
    Init(properties: PropType, style?: null | {
        shape?: RectTuple;
    }): null | HTMLDivElement;
    /** @type {ScreenLoadHandler} */
    Load(): Promise<void>;
    /**
     * Construct and return the (unpopulated) {@link DialogMenu.ids.root} element.
     * @abstract
     * @returns {HTMLElement}
     */
    _Load(): HTMLElement;
    /** @type {ScreenUnloadHandler} */
    Unload(): void;
    /** @type {MouseEventListener} */
    Click(event: PointerEvent): void;
    /** @type {ScreenDrawHandler} */
    Draw(): void;
    /** @type {ScreenRunHandler} */
    Run(time: number): void;
    /** @type {ScreenResizeHandler} */
    Resize(load: boolean): void;
    /** @type {ScreenExitHandler} */
    Exit(): void;
    /** @type {KeyboardEventListener} */
    KeyDown(event: KeyboardEvent): boolean;
    /**
     * Reload the subscreen, updating the DOM elements and, if required, re-assigning the character and focus group.
     * @param {null | Partial<PropType>} properties
     * @param {null | DialogMenu.ReloadOptions} [options] - Further customization options
     * @returns {Promise<boolean>} - Whether an update was triggered or aborted
     */
    Reload(properties?: null | Partial<PropType>, options?: null | DialogMenu.ReloadOptions): Promise<boolean>;
    /**
     * See {@link DialogMenu.Reload}
     * @param {Partial<PropType>} properties
     * @returns {{ status: false, param?: never } | { status: true, param: DialogMenu.ReloadParam<PropType> }}
     */
    _ReloadValidate(properties: Partial<PropType>): {
        status: false;
        param?: never;
    } | {
        status: true;
        param: DialogMenu.ReloadParam<PropType>;
    };
    /**
     * See {@link DialogMenu.Reload}
     * @param {DialogMenu.ReloadParam<PropType>} param
     * @param {DialogMenu.ReloadOptions} options
     * @returns {boolean}
     */
    _Reload(param: DialogMenu.ReloadParam<PropType>, options: DialogMenu.ReloadOptions): boolean;
    /**
     * A {@link DialogMenu.Reload} helper function for reloading {@link DialogMenu.ids.status} elements.
     * @abstract
     * @param {HTMLElement} root
     * @param {HTMLElement} status
     * @param {PropType} properties
     * @param {Pick<DialogMenu.ReloadOptions, "status" | "statusTimer">} options
     */
    _ReloadStatus(root: HTMLElement, status: HTMLElement, properties: PropType, options: Pick<DialogMenu.ReloadOptions, "status" | "statusTimer">): void;
    /**
     * A {@link DialogMenu.Reload} helper function for reloading {@link DialogMenu.ids.grid} elements.
     * @abstract
     * @param {HTMLElement} root
     * @param {HTMLElement} buttonGrid
     * @param {PropType} properties
     * @param {Pick<DialogMenu.ReloadOptions, "reset" | "resetScrollbar" | "resetDialogItems">} options
     */
    _ReloadButtonGrid(root: HTMLElement, buttonGrid: HTMLElement, properties: PropType, options: Pick<DialogMenu.ReloadOptions, "reset" | "resetScrollbar" | "resetDialogItems">): void;
    /**
     * A {@link DialogMenu.Reload} helper function for reloading {@link DialogMenu.ids.icon} elements.
     * @abstract
     * @param {HTMLElement} root
     * @param {HTMLElement} icon
     * @param {PropType} properties
     * @param {Pick<DialogMenu.ReloadOptions, never>} options
     */
    _ReloadIcon(root: HTMLElement, icon: HTMLElement, properties: PropType, options: Pick<DialogMenu.ReloadOptions, never>): void;
    /**
     * A {@link DialogMenu.Reload} helper function for reloading {@link DialogMenu.ids.menubar} elements.
     * @abstract
     * @param {HTMLElement} root
     * @param {HTMLElement} menubar
     * @param {PropType} properties
     * @param {Pick<DialogMenu.ReloadOptions, "reset">} options
     */
    _ReloadMenubar(root: HTMLElement, menubar: HTMLElement, properties: PropType, options: Pick<DialogMenu.ReloadOptions, "reset">): void;
    /**
     * Return an error status (if any) for when an item or activity is clicked.
     *
     * Error statuses are used for evaluating whether the relevant grid buttons must be disabled or not.
     * @param {Character} C - The target character
     * @param {ClickedObj} clickedObj - The item that is clicked
     * @param {null | Item} equippedItem - The item that is equipped (if any)
     * @returns {null | string} - The error status or `null` if everything is ok
     */
    GetClickStatus(C: Character, clickedObj: ClickedObj, equippedItem?: null | Item): null | string;
    /**
     * Return the underlying item or activity object of the passed grid button.
     * @abstract
     * @param {HTMLButtonElement} button - The clicked button
     * @returns {ClickedObj | null} - The button's underlying item or activity object
     */
    _GetClickedObject(button: HTMLButtonElement): ClickedObj | null;
    /**
     * Helper function for handling the clicks of successfully validated grid button clicks.
     * @abstract
     * @param {HTMLButtonElement} button - The clicked button
     * @param {Character} C - The target character
     * @param {ClickedObj} clickedObj - The buttons underlying object (item or activity)
     * @param {null | Item} equippedItem - The currently equipped item
     * @returns {void}
     */
    _ClickButton(button: HTMLButtonElement, C: Character, clickedObj: ClickedObj, equippedItem: null | Item): void;
    /**
     * @param {string} id
     * @returns {HTMLDivElement}
     */
    _ConstructPaginateButtons(id: string): HTMLDivElement;
}
/**
 * {@link DialogMenu} abstract subclass for dialog menus with a focus group.
 * @abstract
 * @template {string} [ModeType=string] - The name of the mode associated with this instance (_e.g._ {@link DialogMenuMode})
 * @template [ClickedObj=any] - The underlying item or activity object of the clicked grid buttons (if applicable)
 * @template {{ C: Character, focusGroup: AssetItemGroup }} [PropType={ C: Character, focusGroup: AssetItemGroup }]
 * @extends {DialogMenu<ModeType, ClickedObj, PropType>}
 */
declare class _DialogFocusMenu<ModeType extends string = string, ClickedObj = any, PropType extends {
    C: Character;
    focusGroup: AssetItemGroup;
} = {
    C: Character;
    focusGroup: AssetItemGroup;
}> extends DialogMenu<ModeType, ClickedObj, PropType> {
    eventListeners: {
        /**
         * See {@link DialogMenu.KeyDown}
         * @type {(this: HTMLButtonElement, ev: PointerEvent) => void}
         */
        _ClickPaginatePrev: (this: HTMLButtonElement, ev: PointerEvent) => void;
        /**
         * See {@link DialogMenu.KeyDown}
         * @type {(this: HTMLButtonElement, ev: PointerEvent) => void}
         */
        _ClickPaginateNext: (this: HTMLButtonElement, ev: PointerEvent) => void;
        /**
         * Provide more consistent mouse wheel scroll behavior by using browser-independent increments.
         * @type {(this: HTMLDivElement, event: WheelEvent) => void}
         */
        _WheelGrid: (this: HTMLDivElement, event: WheelEvent) => void;
        /**
         * @type {(this: HTMLButtonElement, ev: PointerEvent) => null | string}
         * @returns {string | null} A status message if an _unexpected_ error is encountered and null otherwise
         */
        _ClickButton: (this: HTMLButtonElement, ev: PointerEvent) => null | string;
        /**
         * @type {(this: HTMLButtonElement, ev: PointerEvent) => null | string}
         * @returns {string | null} A status message if an _expected_ error is encountered and null otherwise
         */
        _ClickDisabledButton: (this: HTMLButtonElement, ev: PointerEvent) => null | string;
    };
    /**
     * Get or set the currently selected group.
     *
     * Performs a hard {@link DialogMenu.Reload} if a new focus group is assigned.
     */
    get focusGroup(): AssetItemGroup | null;
    set focusGroup(value: AssetItemGroup | null);
    /**
     * @param {ModeType} mode The name of the mode associated with this instance
     */
    constructor(mode: ModeType);
    /** @type {DialogMenu["Load"]} */
    Load(): Promise<void>;
}
/**
 * @template {string} T
 * @extends {_DialogFocusMenu<T, DialogInventoryItem>}
 */
declare class _DialogItemMenu<T extends string> extends _DialogFocusMenu<T, DialogInventoryItem> {
    ids: Readonly<{
        root: "dialog-inventory";
        status: "dialog-inventory-status";
        grid: "dialog-inventory-grid";
        icon: "dialog-inventory-icon";
        paginate: "dialog-inventory-paginate";
    }>;
    _initPropertyNames: readonly ["C", "focusGroup"];
    /** @satisfies {DialogMenu<T, DialogInventoryItem>["clickStatusCallbacks"]} */
    clickStatusCallbacks: {
        InventoryBlockedOrLimited: (C: Character, clickedItem: DialogInventoryItem, equippedItem: Item | null | undefined) => string | null;
        InventoryDisallow: (C: Character, clickedItem: DialogInventoryItem, equippedItem: Item | null | undefined) => string | null;
        CanInteract: (C: Character, clickedItem: DialogInventoryItem, equippedItem: Item | null | undefined) => string | null;
        InventoryGroupIsAvailable: (C: Character, clickedItem: DialogInventoryItem, equippedItem: Item | null | undefined) => string | null;
        AsylumGGTSControlItem: (C: Character, clickedItem: DialogInventoryItem, equippedItem: Item | null | undefined) => string | null;
        DialogAllowItemClick: (C: Character, clickedItem: DialogInventoryItem, equippedItem: Item | null | undefined) => string | null;
        DialogCanUnlock: (C: Character, clickedItem: DialogInventoryItem, equippedItem: Item | null | undefined) => string | null;
        InventoryChatRoomAllow: (C: Character, clickedItem: DialogInventoryItem, equippedItem: Item | null | undefined) => string | null;
        SelfBondage: (C: Character, clickedItem: DialogInventoryItem, equippedItem: Item | null | undefined) => string | null;
    };
    _Load(): HTMLElement;
    /** @type {_DialogFocusMenu["_ReloadStatus"]} */
    _ReloadStatus(root: HTMLElement, span: HTMLElement, properties: {
        C: Character;
        focusGroup: AssetItemGroup;
    }, options: Pick<DialogMenu.ReloadOptions, "status" | "statusTimer">): void;
    /** @type {_DialogFocusMenu["_ReloadButtonGrid"]} */
    _ReloadButtonGrid(root: HTMLElement, buttonGrid: HTMLElement, properties: {
        C: Character;
        focusGroup: AssetItemGroup;
    }, options: Pick<DialogMenu.ReloadOptions, "reset" | "resetDialogItems" | "resetScrollbar">): void;
    /** @type {_DialogFocusMenu["_ReloadIcon"]} */
    _ReloadIcon(root: HTMLElement, icon: HTMLElement, properties: {
        C: Character;
        focusGroup: AssetItemGroup;
    }, options: Pick<DialogMenu.ReloadOptions, never>): void;
    /** @type {_DialogFocusMenu["_ReloadMenubar"]} */
    _ReloadMenubar(root: HTMLElement, menubar: HTMLElement, properties: {
        C: Character;
        focusGroup: AssetItemGroup;
    }, options: Pick<DialogMenu.ReloadOptions, "reset">): void;
    /**
     * For a given grid button return the underlying item or activity.
     * @type {DialogMenu<string, DialogInventoryItem>["_GetClickedObject"]}
     */
    _GetClickedObject(button: HTMLButtonElement): DialogInventoryItem | null;
    /**
     * @type {DialogMenu<string, DialogInventoryItem>["_ClickButton"]}
     */
    _ClickButton(button: HTMLButtonElement, C: Character, clickedObj: DialogInventoryItem, equippedItem: Item | null): void;
}
/**
 * @template {string} T
 * @extends {_DialogFocusMenu<T, DialogInventoryItem>}
 */
declare class _DialogLockingMenu<T extends string> extends _DialogFocusMenu<T, DialogInventoryItem> {
    ids: Readonly<{
        root: "dialog-locking";
        status: "dialog-locking-status";
        grid: "dialog-locking-grid";
        paginate: "dialog-locking-paginate";
    }>;
    _initPropertyNames: readonly ["C", "focusGroup"];
    /** @satisfies {DialogMenu<T, DialogInventoryItem>["clickStatusCallbacks"]} */
    clickStatusCallbacks: {
        InventoryBlockedOrLimited: (C: Character, clickedLock: DialogInventoryItem, equippedItem: Item | null | undefined) => string | null;
        CurrentItem: (C: Character, clickedLock: DialogInventoryItem, equippedItem: Item | null | undefined) => string | null;
        InventoryDoesItemAllowLock: (C: Character, clickedLock: DialogInventoryItem, equippedItem: Item | null | undefined) => string | null;
    };
    _Load(): HTMLElement;
    /** @type {_DialogFocusMenu["_ReloadStatus"]} */
    _ReloadStatus(root: HTMLElement, status: HTMLElement, properties: {
        C: Character;
        focusGroup: AssetItemGroup;
    }, options: Pick<DialogMenu.ReloadOptions, "status" | "statusTimer">): void;
    /** @type {_DialogFocusMenu["_ReloadButtonGrid"]} */
    _ReloadButtonGrid(root: HTMLElement, buttonGrid: HTMLElement, properties: {
        C: Character;
        focusGroup: AssetItemGroup;
    }, options: Pick<DialogMenu.ReloadOptions, "reset" | "resetDialogItems" | "resetScrollbar">): void;
    /** @type {_DialogFocusMenu["_ReloadIcon"]} */
    _ReloadIcon(root: HTMLElement, icon: HTMLElement, properties: {
        C: Character;
        focusGroup: AssetItemGroup;
    }, options: Pick<DialogMenu.ReloadOptions, never>): void;
    /** @type {_DialogFocusMenu["_ReloadMenubar"]} */
    _ReloadMenubar(root: HTMLElement, menubar: HTMLElement, properties: {
        C: Character;
        focusGroup: AssetItemGroup;
    }, options: Pick<DialogMenu.ReloadOptions, "reset">): void;
    /** @type {DialogMenu<string, DialogInventoryItem>["_GetClickedObject"]} */
    _GetClickedObject(button: HTMLButtonElement): DialogInventoryItem | null;
    /** @type {DialogMenu<string, DialogInventoryItem>["_ClickButton"]} */
    _ClickButton(button: HTMLButtonElement, C: Character, clickedLock: DialogInventoryItem, equippedItem: Item | null): void;
}
/**
 * @template {string} T
 * @extends {_DialogFocusMenu<T, DialogInventoryItem>}
 */
declare class _DialogPermissionMenu<T extends string> extends _DialogFocusMenu<T, DialogInventoryItem> {
    ids: Readonly<{
        root: "dialog-permission";
        status: "dialog-permission-status";
        grid: "dialog-permission-grid";
        paginate: "dialog-permission-paginate";
    }>;
    _initPropertyNames: readonly ["C", "focusGroup"];
    /** @type {DialogMenu<T, DialogInventoryItem>["clickStatusCallbacks"]} */
    clickStatusCallbacks: DialogMenu<T, DialogInventoryItem>["clickStatusCallbacks"];
    _Load(): HTMLElement;
    /** @type {_DialogFocusMenu["_ReloadStatus"]} */
    _ReloadStatus(root: HTMLElement, span: HTMLElement, properties: {
        C: Character;
        focusGroup: AssetItemGroup;
    }, options: Pick<DialogMenu.ReloadOptions, "status" | "statusTimer">): void;
    /** @type {_DialogFocusMenu["_ReloadButtonGrid"]} */
    _ReloadButtonGrid(root: HTMLElement, buttonGrid: HTMLElement, properties: {
        C: Character;
        focusGroup: AssetItemGroup;
    }, options: Pick<DialogMenu.ReloadOptions, "reset" | "resetDialogItems" | "resetScrollbar">): void;
    /** @type {_DialogFocusMenu["_ReloadIcon"]} */
    _ReloadIcon(root: HTMLElement, icon: HTMLElement, properties: {
        C: Character;
        focusGroup: AssetItemGroup;
    }, options: Pick<DialogMenu.ReloadOptions, never>): void;
    /** @type {_DialogFocusMenu["_ReloadMenubar"]} */
    _ReloadMenubar(root: HTMLElement, menubar: HTMLElement, properties: {
        C: Character;
        focusGroup: AssetItemGroup;
    }, options: Pick<DialogMenu.ReloadOptions, "reset">): void;
    /** @type {DialogMenu<string, DialogInventoryItem>["_GetClickedObject"]} */
    _GetClickedObject(button: HTMLButtonElement): DialogInventoryItem | null;
    /** @type {DialogMenu<string, DialogInventoryItem>["_ClickButton"]} */
    _ClickButton(button: HTMLButtonElement, C: Character, clickedObj: DialogInventoryItem, equippedItem: Item | null): void;
}
/**
 * @template {string} T
 * @extends {_DialogFocusMenu<T, ItemActivity>}
 */
declare class _DialogActivitiesMenu<T extends string> extends _DialogFocusMenu<T, ItemActivity> {
    ids: Readonly<{
        root: "dialog-activity";
        status: "dialog-activity-status";
        grid: "dialog-activity-grid";
        paginate: "dialog-activity-paginate";
    }>;
    _initPropertyNames: readonly ["C", "focusGroup"];
    /** @type {DialogMenu<T, ItemActivity>["clickStatusCallbacks"]} */
    clickStatusCallbacks: DialogMenu<T, ItemActivity>["clickStatusCallbacks"];
    _Load(): HTMLElement;
    /** @type {_DialogFocusMenu["_ReloadStatus"]} */
    _ReloadStatus(root: HTMLElement, span: HTMLElement, properties: {
        C: Character;
        focusGroup: AssetItemGroup;
    }, options: Pick<DialogMenu.ReloadOptions, "status" | "statusTimer">): void;
    /** @type {_DialogFocusMenu["_ReloadButtonGrid"]} */
    _ReloadButtonGrid(root: HTMLElement, buttonGrid: HTMLElement, properties: {
        C: Character;
        focusGroup: AssetItemGroup;
    }, options: Pick<DialogMenu.ReloadOptions, "reset" | "resetDialogItems" | "resetScrollbar">): void;
    /** @type {_DialogFocusMenu["_ReloadIcon"]} */
    _ReloadIcon(): void;
    /** @type {_DialogFocusMenu["_ReloadMenubar"]} */
    _ReloadMenubar(root: HTMLElement, menubar: HTMLElement, properties: {
        C: Character;
        focusGroup: AssetItemGroup;
    }, options: Pick<DialogMenu.ReloadOptions, "reset">): void;
    /** @type {DialogMenu<string, ItemActivity>["_GetClickedObject"]} */
    _GetClickedObject(button: HTMLButtonElement): ItemActivity | null;
    /** @type {DialogMenu<string, ItemActivity>["_ClickButton"]} */
    _ClickButton(button: HTMLButtonElement, C: Character, clickedObj: ItemActivity, equippedItem: Item | null): void;
}
/**
 * @template {string} T
 * @extends {_DialogFocusMenu<T, null>}
 */
declare class _DialogCraftedMenu<T extends string> extends _DialogFocusMenu<T, null> {
    ids: Readonly<{
        root: "dialog-crafted";
        status: "dialog-crafted-status";
        icon: "dialog-crafted-icon";
        footer: "dialog-crafted-footer";
        info: "dialog-crafted-info";
        description: "dialog-crafted-description";
        private: "dialog-crafted-private";
        name: "dialog-crafted-name";
        property: "dialog-crafted-property";
        crafter: "dialog-crafted-crafter";
        gap: "dialog-crafted-gap";
    }>;
    _initPropertyNames: readonly ["C", "focusGroup"];
    /** @type {DialogMenu["clickStatusCallbacks"]} */
    clickStatusCallbacks: DialogMenu["clickStatusCallbacks"];
    _Load(): HTMLElement;
    /** @type {_DialogFocusMenu["_ReloadStatus"]} */
    _ReloadStatus(root: HTMLElement, span: HTMLElement, properties: {
        C: Character;
        focusGroup: AssetItemGroup;
    }, options: Pick<DialogMenu.ReloadOptions, "status" | "statusTimer">): void;
    /** @type {_DialogFocusMenu["_ReloadButtonGrid"]} */
    _ReloadButtonGrid(root: HTMLElement, buttonGrid: HTMLElement, properties: {
        C: Character;
        focusGroup: AssetItemGroup;
    }, options: Pick<DialogMenu.ReloadOptions, "reset" | "resetDialogItems" | "resetScrollbar">): void;
    /** @type {_DialogFocusMenu["_ReloadIcon"]} */
    _ReloadIcon(root: HTMLElement, icon: HTMLElement, properties: {
        C: Character;
        focusGroup: AssetItemGroup;
    }, options: Pick<DialogMenu.ReloadOptions, never>): void;
    /** @type {_DialogFocusMenu["_ReloadMenubar"]} */
    _ReloadMenubar(root: HTMLElement, menubar: HTMLElement, properties: {
        C: Character;
        focusGroup: AssetItemGroup;
    }, options: Pick<DialogMenu.ReloadOptions, "reset">): void;
    /** @type {DialogMenu<string, null>["_GetClickedObject"]} */
    _GetClickedObject(button: HTMLButtonElement): null;
    /** @type {DialogMenu<string, null>["_ClickButton"]} */
    _ClickButton(button: HTMLButtonElement, C: Character, clickedObj: null, equippedItem: Item | null): void;
}
/**
 * @template {string} T
 * @extends {DialogMenu<T, DialogLine, { C: Character }>}
 */
declare class _DialogDialogMenu<T extends string> extends DialogMenu<T, DialogLine, {
    C: Character;
}> {
    eventListeners: {
        /**
         * @type {(this: HTMLButtonElement, ev: PointerEvent) => null | string}
         * @returns {string | null} A status message if an _unexpected_ error is encountered and null otherwise
         */
        _ClickButton: (this: HTMLButtonElement, ev: PointerEvent) => null | string;
        /**
         * @type {(this: HTMLButtonElement, ev: PointerEvent) => null | string}
         * @returns {string | null} A status message if an _expected_ error is encountered and null otherwise
         */
        _ClickDisabledButton: (this: HTMLButtonElement, ev: PointerEvent) => null | string;
        /**
         * See {@link DialogMenu.KeyDown}
         * @type {(this: HTMLButtonElement, ev: PointerEvent) => void}
         */
        _ClickPaginatePrev: (this: HTMLButtonElement, ev: PointerEvent) => void;
        /**
         * See {@link DialogMenu.KeyDown}
         * @type {(this: HTMLButtonElement, ev: PointerEvent) => void}
         */
        _ClickPaginateNext: (this: HTMLButtonElement, ev: PointerEvent) => void;
        /**
         * Provide more consistent mouse wheel scroll behavior by using browser-independent increments.
         * @type {(this: HTMLDivElement, event: WheelEvent) => void}
         */
        _WheelGrid: (this: HTMLDivElement, event: WheelEvent) => void;
        /** @type {(this: HTMLButtonElement, ev: PointerEvent) => void} */
        _ClickMenubarExit: (this: HTMLButtonElement, ev: PointerEvent) => void;
    };
    ids: Readonly<{
        root: "dialog-dialog";
        status: "dialog-dialog-status";
        grid: "dialog-dialog-grid";
        menubar: "dialog-dialog-menubar";
    }>;
    _initPropertyNames: readonly ["C"];
    defaultShape: readonly [1005, 15, 995, 962];
    /** @type {DialogMenu<string, DialogLine>["clickStatusCallbacks"]} */
    clickStatusCallbacks: DialogMenu<string, DialogLine>["clickStatusCallbacks"];
    /**
     * @param {T} mode
     */
    constructor(mode: T);
    /** @type {DialogMenu["Draw"]} */
    Draw(): void;
    _Load(): HTMLElement;
    /** @type {ScreenExitHandler} */
    Exit(): void;
    /** @type {VoidHandler} */
    Unload(): void;
    /** @type {DialogMenu["_ReloadStatus"]} */
    _ReloadStatus(root: HTMLElement, span: HTMLElement, properties: DialogMenu.InitProperties, options: Pick<DialogMenu.ReloadOptions, "status" | "statusTimer">): void;
    /** @type {DialogMenu["_ReloadButtonGrid"]} */
    _ReloadButtonGrid(root: HTMLElement, buttonGrid: HTMLElement, properties: DialogMenu.InitProperties, options: Pick<DialogMenu.ReloadOptions, "reset" | "resetDialogItems" | "resetScrollbar">): void;
    /** @type {DialogMenu["_ReloadIcon"]} */
    _ReloadIcon(root: HTMLElement, icon: HTMLElement, propertes: DialogMenu.InitProperties, options: Pick<DialogMenu.ReloadOptions, never>): void;
    /** @type {DialogMenu["_ReloadMenubar"]} */
    _ReloadMenubar(root: HTMLElement, menubar: HTMLElement, properties: DialogMenu.InitProperties, options: Pick<DialogMenu.ReloadOptions, "reset">): void;
    /** @type {DialogMenu<string, DialogLine>["_GetClickedObject"]} */
    _GetClickedObject(button: HTMLButtonElement): DialogLine | null;
    /** @type {DialogMenu<string, DialogLine>["_ClickButton"]} */
    _ClickButton(button: HTMLButtonElement, C: Character, clickedDialog: DialogLine): void;
}
/**
 * @template {DialogSelfMenuName} [ModeType=DialogSelfMenuName]
 * @template [T=any]
 * @extends {DialogMenu<ModeType, T, { C: PlayerCharacter }>}
 */
declare class _DialogSelfMenu<ModeType extends DialogSelfMenuName = DialogSelfMenuName, T = any> extends DialogMenu<ModeType, T, {
    C: PlayerCharacter;
}> {
    eventListeners: {
        /**
         * @type {(this: HTMLButtonElement, ev: PointerEvent) => null | string}
         * @returns {string | null} A status message if an _unexpected_ error is encountered and null otherwise
         */
        _ClickButton: (this: HTMLButtonElement, ev: PointerEvent) => null | string;
        /**
         * @type {(this: HTMLButtonElement, ev: PointerEvent) => null | string}
         * @returns {string | null} A status message if an _expected_ error is encountered and null otherwise
         */
        _ClickDisabledButton: (this: HTMLButtonElement, ev: PointerEvent) => null | string;
        /**
         * See {@link DialogMenu.KeyDown}
         * @type {(this: HTMLButtonElement, ev: PointerEvent) => void}
         */
        _ClickPaginatePrev: (this: HTMLButtonElement, ev: PointerEvent) => void;
        /**
         * See {@link DialogMenu.KeyDown}
         * @type {(this: HTMLButtonElement, ev: PointerEvent) => void}
         */
        _ClickPaginateNext: (this: HTMLButtonElement, ev: PointerEvent) => void;
        /**
         * Provide more consistent mouse wheel scroll behavior by using browser-independent increments.
         * @type {(this: HTMLDivElement, event: WheelEvent) => void}
         */
        _WheelGrid: (this: HTMLDivElement, event: WheelEvent) => void;
        _ClickMenuButton(this: HTMLButtonElement, ev: PointerEvent): void;
        _ClickDisabledMenuButton(this: HTMLButtonElement, ev: PointerEvent): void;
    };
    _initPropertyNames: readonly ["C"];
    defaultShape: readonly [15, 15, 500, 940];
    /**
     * An object mapping button {@link HTMLButtonElement.name}s to their respective click + validation functions
     * @type {Record<string, DialogMenu.MenuButtonData<{ C: PlayerCharacter }>>}
     */
    menubarEventListeners: Record<string, DialogMenu.MenuButtonData<{
        C: PlayerCharacter;
    }>>;
    /** @type {DialogMenu<ModeType, T, { C: PlayerCharacter }>["Init"]} */
    Init(parameters: {
        C: PlayerCharacter;
    }, style: {
        shape?: RectTuple;
    } | null | undefined): HTMLDivElement | null;
    /**
     * Whether this self-menu is accessible via the "view next page" button.
     * @param {PlayerCharacter} C
     */
    IsAvailable(C: PlayerCharacter): boolean;
    /**
     * @param {ModeType} mode The name of the mode associated with this instance
     */
    constructor(mode: ModeType);
    /** @type {DialogMenu<ModeType, T, { C: PlayerCharacter }>["_ReloadMenubar"]} */
    _ReloadMenubar(root: HTMLElement, menubar: HTMLElement, properties: {
        C: PlayerCharacter;
    }, options: Pick<DialogMenu.ReloadOptions, "reset">): void;
}
/**
 * @template {DialogSelfMenuName} ModeType
 * @extends {_DialogSelfMenu<ModeType, ExpressionPair>}
 */
declare class _DialogExpressionMenu<ModeType extends DialogSelfMenuName> extends _DialogSelfMenu<ModeType, ExpressionPair> {
    eventListeners: {
        /**
         * @type {(this: HTMLButtonElement, ev: PointerEvent) => null | string}
         * @returns {string | null} A status message if an _unexpected_ error is encountered and null otherwise
         */
        _ClickButton: (this: HTMLButtonElement, ev: PointerEvent) => null | string;
        /**
         * @type {(this: HTMLButtonElement, ev: PointerEvent) => null | string}
         * @returns {string | null} A status message if an _expected_ error is encountered and null otherwise
         */
        _ClickDisabledButton: (this: HTMLButtonElement, ev: PointerEvent) => null | string;
        /**
         * See {@link DialogMenu.KeyDown}
         * @type {(this: HTMLButtonElement, ev: PointerEvent) => void}
         */
        _ClickPaginatePrev: (this: HTMLButtonElement, ev: PointerEvent) => void;
        /**
         * See {@link DialogMenu.KeyDown}
         * @type {(this: HTMLButtonElement, ev: PointerEvent) => void}
         */
        _ClickPaginateNext: (this: HTMLButtonElement, ev: PointerEvent) => void;
        /**
         * Provide more consistent mouse wheel scroll behavior by using browser-independent increments.
         * @type {(this: HTMLDivElement, event: WheelEvent) => void}
         */
        _WheelGrid: (this: HTMLDivElement, event: WheelEvent) => void;
        _ClickMenuButton(this: HTMLButtonElement, ev: PointerEvent): void;
        _ClickDisabledMenuButton(this: HTMLButtonElement, ev: PointerEvent): void;
        _expressionRadioGroupClick(this: HTMLButtonElement, ev: PointerEvent): void;
    };
    /** @satisfies {Record<string, DialogMenu.MenuButtonData<{ C: PlayerCharacter }>>} */
    menubarEventListeners: {
        /** @type {DialogMenu.MenuButtonData<{ C: PlayerCharacter }>} */
        color: DialogMenu.MenuButtonData<{
            C: PlayerCharacter;
        }>;
        /** @type {DialogMenu.MenuButtonData<{ C: PlayerCharacter }>} */
        blindness: DialogMenu.MenuButtonData<{
            C: PlayerCharacter;
        }>;
        /** @type {DialogMenu.MenuButtonData<{ C: PlayerCharacter }>} */
        blink: DialogMenu.MenuButtonData<{
            C: PlayerCharacter;
        }>;
        /** @type {DialogMenu.MenuButtonData<{ C: PlayerCharacter }>} */
        clear: DialogMenu.MenuButtonData<{
            C: PlayerCharacter;
        }>;
    };
    ids: Readonly<{
        root: "dialog-expression";
        status: "dialog-expression-status";
        menubar: "dialog-expression-menubar";
        menuLeft: "dialog-expression-menu-left";
        grid: "dialog-expression-button-grid";
    }>;
    /** @satisfies {DialogMenu<ModeType, ExpressionPair>["clickStatusCallbacks"]} */
    clickStatusCallbacks: {
        CharacterIsExpressionAllowed: (C: Character, clickedItem: ExpressionPair, equippedItem: Item | null | undefined) => string | null;
    };
    /**
     * See {@link _DialogExpressionMenu.facialExpressions}
     * @private
     * @type {null | Readonly<Partial<Record<ExpressionGroupName, readonly (null | ExpressionName)[]>>>}
     */
    private _facialExpressions;
    /**
     * Get an object with all UI-configurable expression group names mapped to their respective expressions.
     * @type {Readonly<Partial<Record<ExpressionGroupName, readonly (null | ExpressionName)[]>>>}
     */
    get facialExpressions(): Readonly<Partial<Record<ExpressionGroupName, readonly (null | ExpressionName)[]>>>;
    get focusGroup(): AssetAppearanceGroup | null;
    /**
     * @param {ModeType} mode The name of the mode associated with this instance
     */
    constructor(mode: ModeType);
    _Load(): HTMLElement;
    /** @type {DialogMenu["_ReloadStatus"]} */
    _ReloadStatus(root: HTMLElement, span: HTMLElement, parameters: DialogMenu.InitProperties, options: Pick<DialogMenu.ReloadOptions, "status" | "statusTimer">): void;
    /** @type {DialogMenu["_ReloadButtonGrid"]} */
    _ReloadButtonGrid(root: HTMLElement, _buttonGrid: HTMLElement, parameters: DialogMenu.InitProperties, options: Pick<DialogMenu.ReloadOptions, "reset" | "resetDialogItems" | "resetScrollbar">): void;
    /** @type {_DialogSelfMenu<ModeType, ExpressionPair>["_ReloadMenubar"]} */
    _ReloadMenubar(root: HTMLElement, menubar: HTMLElement, { C }: {
        C: PlayerCharacter;
    }, options: Pick<DialogMenu.ReloadOptions, "reset">): void;
    /** @type {DialogMenu["_ReloadIcon"]} */
    _ReloadIcon(root: HTMLElement, icon: HTMLElement, parameters: DialogMenu.InitProperties, options: Pick<DialogMenu.ReloadOptions, never>): void;
    /** @type {DialogMenu<string, ExpressionPair>["_GetClickedObject"]} */
    _GetClickedObject(button: HTMLButtonElement): ExpressionPair | null;
    /** @type {DialogMenu<string, ExpressionPair>["_ClickButton"]} */
    _ClickButton(button: HTMLButtonElement, C: Character, clickedObj: ExpressionPair, equippedItem: Item | null): void;
}
/**
 * @template {DialogSelfMenuName} ModeType
 * @extends {_DialogSelfMenu<ModeType, Pose>}
 */
declare class _DialogPoseMenu<ModeType extends DialogSelfMenuName> extends _DialogSelfMenu<ModeType, Pose> {
    eventListeners: {
        /**
         * @type {(this: HTMLButtonElement, ev: PointerEvent) => null | string}
         * @returns {string | null} A status message if an _unexpected_ error is encountered and null otherwise
         */
        _ClickButton: (this: HTMLButtonElement, ev: PointerEvent) => null | string;
        /**
         * @type {(this: HTMLButtonElement, ev: PointerEvent) => null | string}
         * @returns {string | null} A status message if an _expected_ error is encountered and null otherwise
         */
        _ClickDisabledButton: (this: HTMLButtonElement, ev: PointerEvent) => null | string;
        /**
         * See {@link DialogMenu.KeyDown}
         * @type {(this: HTMLButtonElement, ev: PointerEvent) => void}
         */
        _ClickPaginatePrev: (this: HTMLButtonElement, ev: PointerEvent) => void;
        /**
         * See {@link DialogMenu.KeyDown}
         * @type {(this: HTMLButtonElement, ev: PointerEvent) => void}
         */
        _ClickPaginateNext: (this: HTMLButtonElement, ev: PointerEvent) => void;
        /**
         * Provide more consistent mouse wheel scroll behavior by using browser-independent increments.
         * @type {(this: HTMLDivElement, event: WheelEvent) => void}
         */
        _WheelGrid: (this: HTMLDivElement, event: WheelEvent) => void;
        _ClickMenuButton(this: HTMLButtonElement, ev: PointerEvent): void;
        _ClickDisabledMenuButton(this: HTMLButtonElement, ev: PointerEvent): void;
        /** @type {(this: HTMLButtonElement, ev: PointerEvent) => void} */
        _clickPoseMutuallyExclusive: (this: HTMLButtonElement, ev: PointerEvent) => void;
    };
    ids: Readonly<{
        root: "dialog-pose";
        status: "dialog-pose-status";
        menubar: "dialog-pose-menubar";
        grid: "dialog-pose-button-grid";
    }>;
    /** @satisfies {DialogMenu<ModeType, Pose>["clickStatusCallbacks"]} */
    clickStatusCallbacks: {
        PoseAvailable(C: Character, pose: Pose): string | null;
        ChatRoomOwnerPresenceRule(C: Character, pose: Pose): string | null;
    };
    /**
     * See {@link poses}
     * @private
     * @type {null | Readonly<Partial<Record<AssetPoseCategory, readonly Pose[]>>>}
     */
    private _poses;
    /**
     * An object mapping all (potentially) button-valid pose categories to their respective poses.
     * @type {Readonly<Partial<Record<AssetPoseCategory, readonly Pose[]>>>}
     */
    get poses(): Readonly<Partial<Record<AssetPoseCategory, readonly Pose[]>>>;
    /**
     * @param {ModeType} mode The name of the mode associated with this instance
     */
    constructor(mode: ModeType);
    _Load(): HTMLElement;
    /** @type {DialogMenu["_ReloadStatus"]} */
    _ReloadStatus(root: HTMLElement, span: HTMLElement, parameters: DialogMenu.InitProperties, options: Pick<DialogMenu.ReloadOptions, "status" | "statusTimer">): void;
    /** @type {DialogMenu["_ReloadButtonGrid"]} */
    _ReloadButtonGrid(root: HTMLElement, buttonGrid: HTMLElement, parameters: DialogMenu.InitProperties, options: Pick<DialogMenu.ReloadOptions, "reset" | "resetDialogItems" | "resetScrollbar">): void;
    /** @type {DialogMenu["_ReloadIcon"]} */
    _ReloadIcon(root: HTMLElement, icon: HTMLElement, parameters: DialogMenu.InitProperties, options: Pick<DialogMenu.ReloadOptions, never>): void;
    /** @type {DialogMenu<string, Pose>["_GetClickedObject"]} */
    _GetClickedObject(button: HTMLButtonElement): Pose | null;
    /** @type {DialogMenu<string, Pose>["_ClickButton"]} */
    _ClickButton(button: HTMLButtonElement, C: Character, pose: Pose): void;
}
/**
 * @template {DialogSelfMenuName} ModeType
 * @extends {_DialogSelfMenu<ModeType, number>}
 */
declare class _DialogSavedExpressionsMenu<ModeType extends DialogSelfMenuName> extends _DialogSelfMenu<ModeType, number> {
    ids: Readonly<{
        root: "dialog-expression-preset";
        status: "dialog-expression-preset-status";
        menubar: "dialog-expression-preset-menubar";
        grid: "dialog-expression-preset-button-grid";
    }>;
    /** @type {DialogMenu<ModeType, number>["clickStatusCallbacks"]} */
    clickStatusCallbacks: DialogMenu<ModeType, number>["clickStatusCallbacks"];
    /**
     * See {@link expressionPreviews}
     * @private
     * @type {null | (null | Character)[]}
     */
    private _expressionPreviews;
    /**
     * @type {readonly (null | Character)[]}
     */
    get expressionPreviews(): readonly (null | Character)[];
    Draw(): void;
    Exit(): void;
    _Load(): HTMLElement;
    /** @type {DialogMenu["_ReloadStatus"]} */
    _ReloadStatus(root: HTMLElement, span: HTMLElement, parameters: DialogMenu.InitProperties, options: Pick<DialogMenu.ReloadOptions, "status" | "statusTimer">): void;
    /** @type {DialogMenu["_ReloadButtonGrid"]} */
    _ReloadButtonGrid(root: HTMLElement, buttonGrid: HTMLElement, parameters: DialogMenu.InitProperties, options: Pick<DialogMenu.ReloadOptions, "reset" | "resetDialogItems" | "resetScrollbar">): void;
    /** @type {DialogMenu["_ReloadIcon"]} */
    _ReloadIcon(root: HTMLElement, icon: HTMLElement, parameters: DialogMenu.InitProperties, options: Pick<DialogMenu.ReloadOptions, never>): void;
    /** @type {DialogMenu<string, number>["_GetClickedObject"]} */
    _GetClickedObject(button: HTMLButtonElement): number | null;
    /** @type {DialogMenu<string, number>["_ClickButton"]} */
    _ClickButton(button: HTMLButtonElement, C: Character, expressionSlot: number): void;
}
/**
 * @template {DialogSelfMenuName} ModeType
 * @extends {_DialogSelfMenu<ModeType, null>}
 */
declare class _DialogOwnerRulesMenu<ModeType extends DialogSelfMenuName> extends _DialogSelfMenu<ModeType, null> {
    ids: Readonly<{
        root: "dialog-owner-rules";
        status: "dialog-owner-rules-status";
        menubar: "dialog-owner-rules-menubar";
        grid: "dialog-owner-rules-grid";
        empty: "dialog-owner-rules-empty";
    }>;
    /** @type {DialogMenu<ModeType, null>["clickStatusCallbacks"]} */
    clickStatusCallbacks: DialogMenu<ModeType, null>["clickStatusCallbacks"];
    /** @type {_DialogSelfMenu["IsAvailable"]} */
    IsAvailable(C: PlayerCharacter): boolean;
    _Load(): HTMLElement;
    /** @type {DialogMenu["_ReloadStatus"]} */
    _ReloadStatus(root: HTMLElement, span: HTMLElement, parameters: DialogMenu.InitProperties, options: Pick<DialogMenu.ReloadOptions, "status" | "statusTimer">): void;
    /** @type {DialogMenu["_ReloadButtonGrid"]} */
    _ReloadButtonGrid(root: HTMLElement, buttonGrid: HTMLElement, parameters: DialogMenu.InitProperties, options: Pick<DialogMenu.ReloadOptions, "reset" | "resetDialogItems" | "resetScrollbar">): void;
    /** @type {DialogMenu["_ReloadIcon"]} */
    _ReloadIcon(root: HTMLElement, icon: HTMLElement, parameters: DialogMenu.InitProperties, options: Pick<DialogMenu.ReloadOptions, never>): void;
    /** @type {DialogMenu<string, null>["_GetClickedObject"]} */
    _GetClickedObject(button: HTMLButtonElement): null;
    /** @type {DialogMenu<string, null>["_ClickButton"]} */
    _ClickButton(button: HTMLButtonElement, C: Character, expressionSlot: null): void;
}
/** @satisfies {Partial<Record<DialogMenuMode, DialogMenu<DialogMenuMode>>>} */
declare var DialogMenuMapping: {
    readonly activities: _DialogActivitiesMenu<"activities">;
    readonly crafted: _DialogCraftedMenu<"crafted">;
    readonly dialog: _DialogDialogMenu<"dialog">;
    readonly items: _DialogItemMenu<"items">;
    readonly locked: _DialogItemMenu<"locked">;
    readonly locking: _DialogLockingMenu<"locking">;
    readonly permissions: _DialogPermissionMenu<"permissions">;
};
/** @satisfies {Record<DialogSelfMenuName, _DialogSelfMenu>} */
declare var DialogSelfMenuMapping: {
    readonly Expression: _DialogExpressionMenu<"Expression">;
    readonly Pose: _DialogPoseMenu<"Pose">;
    readonly SavedExpressions: _DialogSavedExpressionsMenu<"SavedExpressions">;
    readonly OwnerRules: _DialogOwnerRulesMenu<"OwnerRules">;
};
/**
 * @param {null | DialogMenuMode} mode
 * @returns {undefined | DialogMenu<DialogMenuMode>}
 */
declare function DialogGetMenu(mode: null | DialogMenuMode): undefined | DialogMenu<DialogMenuMode>;
/**
 * @param {null | DialogSelfMenuName} mode
 * @returns {undefined | _DialogSelfMenu}
 */
declare function DialogGetSelfMenu(mode: null | DialogSelfMenuName): undefined | _DialogSelfMenu;
/**
 * Searches in the dialog for a specific stage keyword and returns that dialog option if we find it, error otherwise
 * @param {string} KeyWord - The key word to search for
 * @returns {string}
 */
declare function DialogFindPlayer(KeyWord: string): string;
/**
 * Searches in the dialog for a specific stage keyword and returns that dialog option if we find it
 * @param {Character} C - The character whose dialog option*
 * @param {string} KeyWord1 - The key word to search for
 * @param {string | null} [KeyWord2] - An optionally given second key word. is only looked for, if specified and the first
 * keyword was not found.
 * @param {boolean} [ReturnPrevious] - If specified, returns the previous dialog, if neither of the the two key words were found
 ns should be searched
 * @returns {string} - The name of a dialog. That can either be the one with the keyword or the previous dialog.
 * An empty string is returned, if neither keyword was found and no previous dialog was given.
 */
declare function DialogFind(C: Character, KeyWord1: string, KeyWord2?: string | null, ReturnPrevious?: boolean): string;
/**
 * Searches in the dialog for a specific stage keyword and returns that dialog option if we find it and replace the names
 * @param {Character} C - The character whose dialog options should be searched
 * @param {string} KeyWord1 - The key word to search for
 * @param {string} [KeyWord2] - An optionally given second key word. is only looked for, if specified and the first
 * keyword was not found.
 * @param {boolean} [ReturnPrevious] - If specified, returns the previous dialog, if neither of the the two key words were found
 * @returns {string} - The name of a dialog. That can either be the one with the keyword or the previous dialog.
 * An empty string is returned, if neither keyword was found and no previous dialog was given. 'SourceCharacter'
 * is replaced with the player's name and 'DestinationCharacter' with the current character's name.
 */
declare function DialogFindAutoReplace(C: Character, KeyWord1: string, KeyWord2?: string, ReturnPrevious?: boolean): string;
/**
 * Draw the up/down arrow to bump a character up and down if they're hidden.
 */
declare function DialogDrawRepositionButton(): void;
/**
 * Draws the top menu buttons of the current dialog.
 *
 * @param {Character} C The character currently focused.
 */
declare function DialogDrawTopMenu(C: Character): void;
declare var DialogFocusGroup: {
    /**
     * Marks the given areas of a body area grid with the same outline the character dialog uses for occupied areas.
     * @param {string} id - The ID of the body area grid
     * @param {ReadonlySet<string>} groupNames - The (dynamic) group names of the areas to mark
     */
    MarkEquipped(id: string, groupNames: ReadonlySet<string>): void;
    /**
     *
     * @param {string} id - The ID for the to-be created focus group grid
     * @param {(this: HTMLButtonElement, ev: PointerEvent) => any} clickListener - The listener to-be executed upon selecting a group; the group name can be retrieved from `this.name`
     * @param {null | { required?: boolean, useDynamicGroupName?: boolean }} options - Further options for the to-be created focus group grid
     * @returns {HTMLElement} - The created element
     */
    Create(id: string, clickListener: (this: HTMLButtonElement, ev: PointerEvent) => any, options?: null | {
        required?: boolean;
        useDynamicGroupName?: boolean;
    }): HTMLElement;
};
/**
 * Load function for starting the Dialog subscreen.
 * @returns {void}
 */
declare function DialogLoad(): void;
/**
 * Draws the initial Dialog screen.
 *
 * This is the main handler for drawing the Dialog UI, which activates
 * when the player clicks on herself or another player.
 *
 * @type {ScreenDrawHandler}
 */
declare function DialogDraw(): void;
/**
 * Sets the current character sub menu to the owner rules
 * @returns {void} - Nothing
 */
declare function DialogViewOwnerRules(): void;
/**
 * Sets the skill ratio for the player, will be a % of effectiveness applied to the skill when using it.
 * This way a player can use only a part of her bondage or evasion skill.
 * @param {SkillType} SkillType - The name of the skill to influence
 * @param {string} NewRatio - The ratio of this skill that should be used
 * @returns {void} - Nothing
 */
declare function DialogSetSkillRatio(SkillType: SkillType, NewRatio: string): void;
/**
 * Leave the dialog and revert back to a safe state, when the player uses her safe word
 * @returns {void} - Nothing
 */
declare function DialogChatRoomSafewordRevert(): void;
/**
 * Leave the dialog and release the player of all restraints before returning them to the Main Lobby
 * @returns {void} - Nothing
 */
declare function DialogChatRoomSafewordRelease(): void;
/**
 * Close the dialog and switch to the crafting screen.
 * @returns {void} - Nothing
 */
declare function DialogOpenCraftingScreen(): void;
/**
 * Check whether it's possible to access the crafting interface.
 * @returns {boolean}
 */
declare function DialogCanCraft(): boolean;
/**
 * Provides a group's real name for male characters
 *
 * @param {Character} C
 * @param {AssetGroup} G
 */
declare function DialogActualNameForGroup(C: Character, G: AssetGroup): string;
/**
 * Propose one of the struggle minigames or start one automatically.
 *
 * This function checks the difficulty of the current struggle attempt and
 * either use the Strength minigame by default or setup the menu state to show
 * the selection screen.
 *
 * @param {Character} C
 * @param {DialogStruggleActionType} Action
 * @param {Item | null} PrevItem
 * @param {DialogInventoryItem | null} NextItem
 */
declare function DialogStruggleStart(C: Character, Action: DialogStruggleActionType, PrevItem: Item | null, NextItem: DialogInventoryItem | null): void;
/**
 * Handle the struggle minigame completing, either as a failure, an interruption, or a success.
 *
 * @type {StruggleCompletionCallback}
 */
declare function DialogStruggleStop(C: Character, Game: StruggleKnownMinigames, { Progress, PrevItem, NextItem, Skill, Attempts, Interrupted, Auto }: StruggleCompletionData): void;
/**
 * Keyboard handler for dialogs
 *
 * @type {KeyboardEventListener}
 */
declare function DialogKeyDown(event: KeyboardEvent): boolean;
/**
 * Mouse down handler for dialogs
 *
 * @type {MouseEventListener}
 */
declare function DialogMouseDown(event: PointerEvent): void;
/**
 * Make an NPC invisible
 * @param {NPCCharacter} npc
 * @returns {void} - Nothing
 */
declare function DialogHideNPC(npc: NPCCharacter): void;
/**
 * Make an NPC invisible
 * @param {NPCCharacter} npc
 * @returns {void} - Nothing
 */
declare function DialogRevealNPC(npc: NPCCharacter): void;
