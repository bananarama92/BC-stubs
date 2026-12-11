/** Namespace for managing the various crafting `Slots`-related modes */
declare var CraftingSlots: {
    /**
     * @private
     * @readonly
     * @type {Map<"scroll", IntersectionObserver>}
     */
    _observers: Map<"scroll", IntersectionObserver>;
    /**
     * @readonly
     */
    eventListeners: {
        /**
         * Exit. Just exit.
         * @type {(this: HTMLButtonElement, ev: PointerEvent) => void}
         */
        clickExit: (this: HTMLButtonElement, ev: PointerEvent) => void;
        /**
         * Open the crafting JSON import modal
         * @type {(this: HTMLButtonElement, ev: PointerEvent) => void}
         */
        clickUpload: (this: HTMLButtonElement, ev: PointerEvent) => void;
        /**
         * Download/export all crafts to JSON
         * @type {(this: HTMLButtonElement, ev: PointerEvent) => void}
         */
        clickDownload: (this: HTMLButtonElement, ev: PointerEvent) => void;
        /**
         * Listener for the `Slot` crafting mode; opens the `Name` mode for item creation/modification.
         *
         * See {@link CraftingSlots._getMultiSelectListeners} for the `Delete` & `Reorder` analog.
         * @type {(this: HTMLButtonElement, ev: PointerEvent) => void}
         */
        clickSlot: (this: HTMLButtonElement, ev: PointerEvent) => void;
        /**
         * Accept a mode specific change for the `Delete` mode
         * @type {(this: HTMLButtonElement, ev: PointerEvent) => void}
         */
        clickModeAcceptSlotDelete: (this: HTMLButtonElement, ev: PointerEvent) => void;
        /**
         * Accept a mode specific change for the `Reorder` mode
         * @type {(this: HTMLButtonElement, ev: PointerEvent) => void}
         */
        clickModeAcceptSlotReorder: (this: HTMLButtonElement, ev: PointerEvent) => void;
        /**
         * Collapse a section/page
         * @type {(this: HTMLButtonElement, ev: PointerEvent) => void}
         */
        clickSectionCollapse: (this: HTMLButtonElement, ev: PointerEvent) => void;
        /**
         * Hide/show crafts based on whether their text content matches the search value
         * @type {(this: HTMLInputElement, ev: Event) => void}
         */
        inputSearch: (this: HTMLInputElement, ev: Event) => void;
        /**
         * Blur the input search and uncollapse + scroll to any matched craft
         * @type {(this: HTMLInputElement, ev: KeyboardEvent) => void}
         */
        keydownSearch: (this: HTMLInputElement, ev: KeyboardEvent) => void;
        /**
         * Switch mooooode
         * @type {(this: HTMLSelectElement, ev: Event) => void}
         */
        changeModeSelect: (this: HTMLSelectElement, ev: Event) => void;
        /**
         * Add the `move` dropeffect whole drag-and-dropping
         * @type {(this: HTMLFieldSetElement, ev: DragEvent) => void}
         */
        dragover: (this: HTMLFieldSetElement, ev: DragEvent) => void;
        /**
         * Drop the dragged content, reordering the crafted item list
         * @type {(this: HTMLFieldSetElement, ev: DragEvent) => void}
         */
        drop: (this: HTMLFieldSetElement, ev: DragEvent) => void;
        /**
         * Clear any remaining drop target markers
         * @type {(this: HTMLElement, ev: DragEvent) => void}
         */
        dragend: (this: HTMLElement, ev: DragEvent) => void;
        /** @type {(this: HTMLDivElement, ev: DragEvent) => void} */
        dragstart: (this: HTMLDivElement, ev: DragEvent) => void;
        /**
         * Set the drop target marker
         * @type {(this: HTMLLIElement, ev: DragEvent) => void}
         */
        dragenter: (this: HTMLLIElement, ev: DragEvent) => void;
        /**
         * Clear the drop target marker
         * @type {(this: HTMLLIElement, ev: DragEvent) => void}
         */
        dragleave: (this: HTMLLIElement, ev: DragEvent) => void;
    };
    /**
     * @readonly
     * @satisfies {Record<string, string>}
     */
    ids: {
        readonly root: "crafting-slot-screen";
        readonly dragImage: "crafting-slot-drag-image";
    };
    /**
     * An object for registering all crafting slot modes
     * @readonly
     * @type {CraftingSlotModeData}
     */
    modeData: CraftingSlotModeData;
    /**
     * Get a set of all registered crafting slot modes.
     * @type {ReadonlySet<CraftingSlotModes>}
     */
    readonly modeKeys: ReadonlySet<CraftingSlotModes>;
    /**
     * Construct click listeners for the crafting slot buttons in the `Delete` & `Reorder` modes.
     *
     * See {@link CraftingSlots.eventListeners.clickSlot} for the `Slot`.
     * @private
     * @param {CraftingSlotModes} mode
     */
    _getMultiSelectListeners: (mode: CraftingSlotModes) => {
        click: (this: HTMLButtonElement, ev: PointerEvent) => void;
        focus: (this: HTMLButtonElement, ev: FocusEvent) => void;
    };
    /**
     * Check wether an element is fully vissible within its parent
     * @private
     * @param {Element} el
     * @param {Element} parent
     * @returns {boolean}
     */
    _isElementVisible: (el: Element, parent: Element) => boolean;
    /**
     * Construct a single crafting slot `<section>` header or, if it already exists, clear if of existing slot buttons
     * @private
     * @param {number} pageIndex - The (0-based) index of the item page as represented by the `<section>`
     * @param {{ craftsPerPage: number, nCrafts: number }} options
     * @returns {{ section: HTMLElement, list: HTMLUListElement }} The section and the button list embedded therein
     */
    _createButtonSection: (pageIndex: number, options: {
        craftsPerPage: number;
        nCrafts: number;
    }) => {
        section: HTMLElement;
        list: HTMLUListElement;
    };
    /**
     * Construct all the various crafting slot `<section>`s, each representing a single "page".
     * @private
     * @param {CraftingSlotModes} mode
     * @param {null | { craftsPerPage?: number }} options
     * @returns {{ sections: HTMLElement[], modeArgs: CraftingSlotsMode.Args[] }}
     */
    _createButtonAllSections: (mode: CraftingSlotModes, options?: null | {
        craftsPerPage?: number;
    }) => {
        sections: HTMLElement[];
        modeArgs: CraftingSlotsMode.Args[];
    };
    /**
     * @private
     * @param {CraftingSlotModes} mode
     * @param {readonly CraftingSlotsMode.Args[]} modeArgs
     */
    _applyModeData: (mode: CraftingSlotModes, modeArgs: readonly CraftingSlotsMode.Args[]) => void;
    /**
     * Use {@link CraftingModeSet} instead.
     * @private
     * @param {CraftingSlotModes} mode
     */
    _changeMode: (mode: CraftingSlotModes) => void;
    /**
     * Construct a crafting Slots-esque screen
     * @param {null | { id?: string, mode?: CraftingSlotModes, craftsPerPage?: number }} options Various options
     * @returns {{ screen: HTMLElement, observer: IntersectionObserver }} The screen and its intersection observer as used for the nav bar
     */
    createScreen: (options?: null | {
        id?: string;
        mode?: CraftingSlotModes;
        craftsPerPage?: number;
    }) => {
        screen: HTMLElement;
        observer: IntersectionObserver;
    };
    /** @type {ScreenLoadHandler} */
    Load: ScreenLoadHandler;
    /** @type {ScreenResizeHandler} */
    Resize: ScreenResizeHandler;
    /**
     * @satisfies {ScreenExitHandler}
     * @param {boolean} [allowDeselect] - Whether exit calls are allowed to clear the current selection in `Delete` and `Reorder`, rather than always exiting the screen
     * @returns {boolean} Whether a deselect-esque action was actually performed
     */
    Exit: (allowDeselect?: boolean) => boolean;
    /** @type {ScreenUnloadHandler} */
    Unload: ScreenUnloadHandler;
    /** @type {KeyboardEventListener} */
    KeyDown: KeyboardEventListener;
    /** @type {ClipboardEventListener} */
    Paste: ClipboardEventListener;
};
