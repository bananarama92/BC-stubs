/**
 * Generate and return a unique {@link HTMLElement.id}.
 *
 * IDs consist of base36-encoded integers whose value is incremented each time this function is called.
 */
declare var ElementGenerateID: () => string;
/**
 * Handles the value of a HTML element. It sets the value of the element when the Value parameter is provided or it returns the value when the parameter is omitted
 * @param {ElementHelp.ElementOrId} elementOrId - The id of the element for which we want to get/set the value.
 * @param {string} [Value] - The value to give to the element (if applicable)
 * @returns {string} - The value of the element (When no value parameter was passed to the function)
 */
declare function ElementValue(elementOrId: ElementHelp.ElementOrId, Value?: string): string;
/**
 * Handles the content of a HTML element. It sets the content of the element when the Content parameter is provided or it returns the value when the parameter is omitted
 * @param {ElementHelp.ElementOrId} elementOrId - The id of the element for which we want to get/set the value.
 * @param {string} [Content] - The content/inner HTML to give to the element (if applicable)
 * @returns {string} - The content of the element (When no Content parameter was passed to the function)
 * @deprecated Use {@link ElementClearContents} or {@link ElementCreate} instead.
 */
declare function ElementContent(elementOrId: ElementHelp.ElementOrId, Content?: string): string;
/**
 * Clears the contents of an HTML element
 * @param {ElementHelp.ElementOrId} elementOrId - The id of the element for which we want to clear the contents.
 */
declare function ElementClearContents(elementOrId: ElementHelp.ElementOrId): void;
/** @satisfies {ElementNoParent} */
declare const ElementNoParent = 0;
declare function ElementCreate<T extends keyof HTMLElementScalarTagNameMap>(options: HTMLOptions<T>): HTMLElementTagNameMap[T];
declare function ElementCreate(options: HTMLOptionsUnion): HTMLElement;
/**
 * Convert the list of passed HTML option children into a list of nodes and/or string
 * @param {HTMLOptions<any>["children"]} children
 * @returns {(string | Node)[]}
 */
declare function ElementParseChildren(children: HTMLOptions<any>["children"]): (string | Node)[];
/**
 * Create a reusable animated loader element.
 * @param {"dots" | "circle"} [variant] - Visual style of loader
 * @param {Omit<HTMLOptions<"span">, "tag">} [options] - Additional element options
 * @returns {HTMLSpanElement}
 */
declare function ElementCreateLoader(variant?: "dots" | "circle", options?: Omit<HTMLOptions<"span">, "tag">): HTMLSpanElement;
/**
 * Creates a new from element in the main document.
 *
 * @param {string | null} ID - The id of the form to create
 * @returns {HTMLFormElement}
 */
declare function ElementCreateForm(ID: string | null): HTMLFormElement;
/**
 * Creates a new text area element in the main document. Does not create a new element if there is already an existing one with the same ID
 * @param {string | null} ID - The id of the text area to create.
 * @param {HTMLElement} [form] - The form the element belongs to
 * @returns {HTMLTextAreaElement}
 */
declare function ElementCreateTextArea(ID: string | null, form?: HTMLElement): HTMLTextAreaElement;
/**
 * Blur event listener for `number`-based `<input>` elements that automatically sanitizes the input value the moment the element is deselected.
 * @type {(this: HTMLInputElement, event: FocusEvent) => void}
 */
declare function ElementNumberInputBlur(event: FocusEvent): void;
/**
 * Wheel event listener for `number`-based `<input>` elements. Allows one to increment/decrement the value
 * @type {(this: HTMLInputElement, event: WheelEvent) => void}
 */
declare function ElementNumberInputWheel(event: WheelEvent): void;
/**
 * Creates a new text input element in the main document.Does not create a new element if there is already an existing one with the same ID
 * @param {string | null} ID - The id of the input tag to create.
 * @param {string} Type - Type of the input tag to create.
 * @param {null | string} [Value] - Value of the input tag to create.
 * @param {null | number | string} [MaxLength] - Maximum input tag of the input to create.
 * @param {null | Node} [form] - The form the element belongs to
 * @returns {HTMLInputElement} - The created HTML input element
 */
declare function ElementCreateInput(ID: string | null, Type: string, Value?: null | string, MaxLength?: null | number | string, form?: null | Node): HTMLInputElement;
/**
 * Creates a new range input element in the main document. Does not create a new element if there is already an
 * existing one with the same id
 * @param {string | null} id - The id of the input tag to create
 * @param {number} value - The initial value of the input
 * @param {number} min - The minimum value of the input
 * @param {number} max - The maximum value of the input
 * @param {number} step - The increment size of the input
 * @param {ThumbIcon} [thumbIcon] - The icon to use for the range input's "thumb" (handle). If not set, the slider will
 * have a default appearance with no custom thumb.
 * @param {boolean} [vertical] - Whether this range input is a vertical slider (defaults to false)
 * @returns {HTMLInputElement} - The created HTML input element
 */
declare function ElementCreateRangeInput(id: string | null, value: number, min: number, max: number, step: number, thumbIcon?: ThumbIcon, vertical?: boolean): HTMLInputElement;
/**
 * Construct a `<select>`-based dropdown menu.
 * @deprecated - Use {@link ElementDropdown.Create} instead
 * @param {string | null} id - The name of the select item.
 * @param {readonly (string | Omit<HTMLOptions<"option">, "tag"> | HTMLOptions<"hr">)[]} optionsList - The list of options for the current select statement. Can be supplied as a simple string or a more extensive `<option>` config.
 * @param {(this: HTMLSelectElement, event: Event) => any} onChange - An event listener to be called, when the value of the drop down box changes
 * @param {null | { required?: boolean, multiple?: boolean, disabled?: boolean, size?: number, name?: string }} [options] - Additional `<select>`-specific properties
 * @param {null | Partial<Record<"select", Omit<HTMLOptions<"select">, "tag">>>} htmlOptions - Additional {@link ElementCreate} options to-be applied to the respective (child) element
 * @returns {HTMLSelectElement} - The created element
 */
declare function ElementCreateDropdown(id: string | null, optionsList: readonly (string | Omit<HTMLOptions<"option">, "tag"> | HTMLOptions<"hr">)[], onChange: (this: HTMLSelectElement, event: Event) => any, options?: null | {
    required?: boolean;
    multiple?: boolean;
    disabled?: boolean;
    size?: number;
    name?: string;
}, htmlOptions?: null | Partial<Record<"select", Omit<HTMLOptions<"select">, "tag">>>): HTMLSelectElement;
/**
 * Namespace for creating `<select>`-based dropdown menus.
 * @namespace
 */
declare var ElementDropdown: {
    /**
     * Construct a `<select>`-based dropdown menu.
     * @param {string | null} id - The name of the select item.
     * @param {readonly (string | Omit<HTMLOptions<"option">, "tag"> | HTMLOptions<"hr">)[]} optionsList - The list of options for the current select statement. Can be supplied as a simple string or a more extensive `<option>` config.
     * @param {(this: HTMLSelectElement, event: Event) => any} onChange - An event listener to be called, when the value of the drop down box changes
     * @param {null | { required?: boolean, multiple?: boolean, disabled?: boolean, size?: number, name?: string }} [options] - Additional `<select>`-specific properties
     * @param {null | Partial<Record<"select", Omit<HTMLOptions<"select">, "tag">>>} htmlOptions - Additional {@link ElementCreate} options to-be applied to the respective (child) element
     * @returns {HTMLSelectElement} - The created element
     */
    Create(id: string | null, optionsList: readonly (string | Omit<HTMLOptions<"option">, "tag"> | HTMLOptions<"hr">)[], onChange: (this: HTMLSelectElement, event: Event) => any, options?: null | {
        required?: boolean;
        multiple?: boolean;
        disabled?: boolean;
        size?: number;
        name?: string;
    }, htmlOptions?: null | Partial<Record<"select", Omit<HTMLOptions<"select">, "tag">>>): HTMLSelectElement;
    /**
     * Construct a `<select>`-based dropdown menu.
     * @param {string | null} id - The name of the select item.
     * @param {readonly (string | Omit<HTMLOptions<"option">, "tag"> | HTMLOptions<"hr">)[]} optionsList - The list of options for the current select statement. Can be supplied as a simple string or a more extensive `<option>` config.
     * @param {string} label - The label of the dropdown menu.
     * @param {(this: HTMLSelectElement, event: Event) => any} onChange - An event listener to be called, when the value of the drop down box changes
     * @param {null | { required?: boolean, multiple?: boolean, disabled?: boolean, size?: number, name?: string }} [options] - Additional `<select>`-specific properties
     * @param {null | Partial<Record<"select" | "label" | "container", Omit<HTMLOptions<any>, "tag">>>} htmlOptions - Additional {@link ElementCreate} options to-be applied to the respective (child) element
     * @returns {HTMLLabelElement} - The created element
     */
    CreateLabelled(id: string | null, optionsList: readonly (string | Omit<HTMLOptions<"option">, "tag"> | HTMLOptions<"hr">)[], label: string, onChange: (this: HTMLSelectElement, event: Event) => any, options?: null | {
        required?: boolean;
        multiple?: boolean;
        disabled?: boolean;
        size?: number;
        name?: string;
    }, htmlOptions?: null | Partial<Record<"select" | "label" | "container", Omit<HTMLOptions<any>, "tag">>>): HTMLLabelElement;
};
/**
 * Construct a custom searchable dropdown menu or, on mobile, a conventional `<select>` element.
 *
 * The element comprises a button trigger displaying the current selection,
 * and a popup containing a search input and a scrollable list of options.
 * Options can optionally be grouped via the `group` field, which inserts a
 * interactive header before each group of options sharing the same value.
 *
 * @example
 * <div id="..." class="searchable-dropdown">
 *     <button class="searchable-dropdown-trigger" aria-haspopup="listbox" aria-expanded="false">
 *         <span class="searchable-dropdown-trigger-label">Selected label</span>
 *         <span class="searchable-dropdown-trigger-arrow">▾</span>
 *     </button>
 *     <div class="searchable-dropdown-popup" hidden>
 *         <input type="search" class="searchable-dropdown-search">
 *         <ul role="listbox" class="searchable-dropdown-list">
 *             <li role="option" data-value="..." aria-selected="true">label</li>
 *             ...
 *         </ul>
 *     </div>
 * </div>
 *
 * @param {string | null} id - The id of the root container; sub-element ids are derived from it.
 * @param {readonly ElementSearchableDropdown.OptionItem[]} optionsList - The available options.
 * @param {(value: string) => void} onChange - Called when the selection changes.
 * @param {ElementSearchableDropdown.CreateOptions | null} [options]
 * @returns {ElementSearchableDropdown.SearchableDropdownElement | HTMLSelectElement}
 */
declare function ElementCreateSearchableDropdown(id: string | null, optionsList: readonly ElementSearchableDropdown.OptionItem[], onChange: (value: string) => void, options?: ElementSearchableDropdown.CreateOptions | null): ElementSearchableDropdown.SearchableDropdownElement | HTMLSelectElement;
/**
 * Creates a new div element in the main document. Does not create a new element if there is already an existing one with the same ID
 * @param {string | null} ID - The id of the div tag to create.
 * @returns {HTMLDivElement} - The created (or pre-existing) div element
 */
declare function ElementCreateDiv(ID: string | null): HTMLDivElement;
/**
 * Removes an element from the main document
 * @param {ElementHelp.ElementOrId | null} elementOrId - The id of the tag to remove from the document.
 * @returns {void} - Nothing
 */
declare function ElementRemove(elementOrId: ElementHelp.ElementOrId | null): void;
/**
 * Draws an existing HTML element at a specific position within the document. The element is "centered" on the given coordinates by dividing its height and width by two.
 * @param {ElementHelp.ElementOrId} ElementOrID - The id of the input tag to (re-)position.
 * @param {number} X - Center point of the element on the X axis.
 * @param {number} Y - Center point of the element on the Y axis.
 * @param {number} W - Width of the element.
 * @param {number} [H] - Height of the element.
 * @returns {void} - Nothing
 */
declare function ElementPosition(ElementOrID: ElementHelp.ElementOrId, X: number, Y: number, W: number, H?: number): void;
/**
 * Draws an existing HTML element at a specific position within the document. The element will not be centered on its given coordinates unlike the ElementPosition function.
 * Not same as ElementPositionFix. Calculates Font size itself.
 * @param {ElementHelp.ElementOrId | null} ElementOrID - The id of the input tag to (re-)position or the element itself.
 * @param {number} X - Starting point of the element on the X axis.
 * @param {number} Y - Starting point of the element on the Y axis.
 * @param {number} W - Width of the element.
 * @param {number} [H] - Height of the element.
 * @param {ElementHelp.AnchorXY} [anchorPosition]
 * @returns {void} - Nothing
 */
declare function ElementPositionFixed(ElementOrID: ElementHelp.ElementOrId | null, X: number, Y: number, W: number, H?: number, anchorPosition?: ElementHelp.AnchorXY): void;
/**
 * Draws an existing HTML element at a specific position within the document. The element will not be centered on its given coordinates unlike the ElementPosition function.
 *
 * Note that usage of {@link ElementPositionFixed} in combination with CSS-based font-size specification is generally recommended over this function.
 * @param {ElementHelp.ElementOrId} ElementOrID - The id of the input tag to (re-)position.
 * @param {number} Font - The size of the font to use.
 * @param {number} X - Starting point of the element on the X axis.
 * @param {number} Y - Starting point of the element on the Y axis.
 * @param {number} W - Width of the element.
 * @param {number} H - Height of the element.
 * @param {ElementHelp.AnchorXY} [anchorPosition]
 * @returns {void} - Nothing
 */
declare function ElementPositionFix(ElementOrID: ElementHelp.ElementOrId, Font: number, X: number, Y: number, W: number, H: number, anchorPosition?: ElementHelp.AnchorXY): void;
/**
 * Sets a custom data-attribute to a specified value on a specified element
 * @param {ElementHelp.ElementOrId} ElementOrId - The id of the element to create/set the data attribute of.
 * @param {string} Name - Name of the data attribute. ("data-" will be automatically appended to it.)
 * @param {string} Value - Value to give to the attribute.
 * @returns {void} - Nothing
 */
declare function ElementSetDataAttribute(ElementOrId: ElementHelp.ElementOrId, Name: string, Value: string): void;
/**
 * Sets an attribute to a specified value on a specified element
 * @param {ElementHelp.ElementOrId} ElementOrId - The id of the element to create/set the data attribute of.
 * @param {string} Name - Name of the attribute.
 * @param {string} Value - Value to give to the attribute.
 * @returns {void} - Nothing
 */
declare function ElementSetAttribute(ElementOrId: ElementHelp.ElementOrId, Name: string, Value: string): void;
/**
 * Removes an attribute from a specified element.
 * @param {ElementHelp.ElementOrId} ElementOrId - The id of the element from which to remove the attribute.
 * @param {string} Name - Name of the attribute to remove.
 * @returns {void} - Nothing
 */
declare function ElementRemoveAttribute(ElementOrId: ElementHelp.ElementOrId, Name: string): void;
/**
 * Scrolls to the end of a specified element
 * @param {ElementHelp.ElementOrId} ElementOrId - The id of the element to scroll down to the bottom of.
 * @param {ScrollOptions} [options] - The behavior of the scroll. Defaults to 'instant'.
 * @returns {void} - Nothing
 */
declare function ElementScrollToEnd(ElementOrId: ElementHelp.ElementOrId, options?: ScrollOptions): void;
/**
 * Returns the given element's scroll position as a percentage, with the top of the element being close to 0 depending on scroll bar size, and the bottom being around 1.
 * To clarify, this is the position of the bottom edge of the scroll bar.
 * @param {ElementHelp.ElementOrId} ElementOrId - The id of the element to find the scroll percentage of.
 * @returns {(number|null)} - A float representing the scroll percentage.
 */
declare function ElementGetScrollPercentage(ElementOrId: ElementHelp.ElementOrId): (number | null);
/**
 * Checks if a given HTML element is scrolled to the very bottom.
 * @param {ElementHelp.ElementOrId} ElementOrId - The id of the element to check for scroll height.
 * @returns {boolean} - Returns TRUE if the specified element is scrolled to the very bottom
 */
declare function ElementIsScrolledToEnd(ElementOrId: ElementHelp.ElementOrId): boolean;
/**
 * Sets the scroll position of an element to a specified percentage of its scrollable content.
 * Ideally scroll percentage should be gotten with {@link ElementGetScrollPercentage}
 *
 * @param {ElementHelp.ElementOrId} ElementOrId
 * @param {number} scrollPercentage
 * @param {ScrollBehavior} scrollBehavior
 * @returns {void}
 */
declare function ElementSetScrollPercentage(ElementOrId: ElementHelp.ElementOrId, scrollPercentage: number, scrollBehavior?: ScrollBehavior): void;
/**
 * Gives focus to a specified existing element for non-mobile users.
 * @param {ElementHelp.ElementOrId} ElementOrId - The id of the element to give focus to.
 * @returns {void} - Nothing
 */
declare function ElementFocus(ElementOrId: ElementHelp.ElementOrId): void;
/**
 * Toggles (non-nested) HTML elements that were created by a given screen. When toggled off, they are hidden (not removed)
 * @param {string} Screen - Screen for which to hide the elements generated
 * @param {boolean} ShouldDisplay - TRUE if we are toggling on the elements, FALSE if we are hiding them.
 */
declare function ElementToggleGeneratedElements(Screen: string, ShouldDisplay: boolean): void;
/**
 * Create a label for a given element
 * @param {string} label
 * @param {HTMLElement | string} forId
 * @param {object} [options]
 * @param {'left' | 'top'} [options.position]
 */
declare function ElementCreateSettingsLabel(label: string, forId: HTMLElement | string, options?: {
    position?: 'left' | 'top';
}): HTMLLabelElement;
/**
 * Create a group of radio buttons
 * @param {string} id
 * @param {(this: HTMLButtonElement, ev: PointerEvent) => void} onclick
 * @param {string} defaultValue
 * @param {{
 * htmlOptions?: Partial<Record<"button" | "tooltip" | "img" | "label", Omit<HTMLOptions<any>, "tag">>>,
 * options?: ElementButton.Options,
 * }[]} options
 */
declare function ElementCreateRadioButtonGroup(id: string, onclick: (this: HTMLButtonElement, ev: PointerEvent) => void, defaultValue: string, options: {
    htmlOptions?: Partial<Record<"button" | "tooltip" | "img" | "label", Omit<HTMLOptions<any>, "tag">>>;
    options?: ElementButton.Options;
}[]): HTMLFieldSetElement;
/**
 * Namespace for creating (DOM-based) dropdown menus filled with checkboxes
 * @namespace
 */
declare var ElementCheckboxDropdown: {
    /**
     * @param {string} idPrefix
     * @param {string} idSuffix
     * @param {string} spanText
     * @param {(this: HTMLInputElement, event: Event) => void} listener
     * @param {boolean} checked
     * @returns {HTMLOptions<"label">}
     */
    _CreateCheckboxPair(idPrefix: string, idSuffix: string, spanText: string, listener: (this: HTMLInputElement, event: Event) => void, checked?: boolean): HTMLOptions<"label">;
    /**
     * Construct a dropdown menu with labeled checkboxes
     * @param {string | null} id - The ID of the element
     * @param {readonly string[]} checkboxList - The checkbox labels
     * @param {(this: HTMLInputElement, event: Event) => void} eventListener - The event listener to-be attached to all checkboxes
     * @param {object} [options]
     * @param {HTMLElement} [options.parent] - The parent element of the dropdown menu; defaults to {@link document.body}
     * @param {boolean} [options.checked] - Whether all checkboxes should be initially checked
     * @returns {HTMLDivElement} - The created dropdown menu
     */
    FromList(id: string | null, checkboxList: readonly string[], eventListener: (this: HTMLInputElement, event: Event) => void, options?: {
        parent?: HTMLElement;
        checked?: boolean;
    }): HTMLDivElement;
    /**
     * Construct a dropdown menu with labeled checkboxes, each group of checkboxes having a header associated with them
     * @param {string | null} id - The ID of the element
     * @param {Record<string, readonly string[]>} checkboxRecord - The checkbox labels
     * @param {(this: HTMLInputElement, event: Event) => void} eventListener - The event listener to-be attached to all checkboxes
     * @param {object} [options]
     * @param {HTMLElement} [options.parent] - The parent element of the dropdown menu; defaults to {@link document.body}
     * @param {boolean} [options.checked] - Whether all checkboxes should be initially checked
     * @returns {HTMLDivElement} - The created dropdown menu
     */
    FromRecord(id: string | null, checkboxRecord: Record<string, readonly string[]>, eventListener: (this: HTMLInputElement, event: Event) => void, options?: {
        parent?: HTMLElement;
        checked?: boolean;
    }): HTMLDivElement;
};
/**
 * Construct a search-based `<input>` element that offers suggestions based on the passed callbacks output.
 *
 * The search suggestions are constructed lazily once the search input is focused.
 * @example
 * <input type="search" id={id} list={`${id}-datalist`}>
 *     <datalist id={`${id}-datalist`}>
 *         <option value="..." />
 *         ...
 *     </datalist>
 * </input>
 * @param {string | null} id - The ID of the to-be created search input; `${id}-datalist` will be assigned the search input's datalist
 * @param {(searchInput: HTMLInputElement) => Iterable<string>} dataCallback - A callback returning all values that will be converted into a datalist `<option>`
 * @param {object} [options]
 * @param {string} [options.value] - Value of the search input
 * @param {Node} [options.parent] - The parent element of the search input; defaults to {@link document.body}
 * @param {number} [options.maxLength] - Maximum input length of the search input
 * @param {number} [options.minLength] - Minimum input length of the search input
 * @param {number} [options.size]
 * @param {string} [options.placeholder]
 * @param {string} [options.name]
 * @param {boolean} [options.disabled]
 * @param {boolean} [options.spellcheck]
 * @param {string | RegExp} [options.pattern]
 * @param {(this: HTMLInputElement, ev: Event) => void} [options.onInput]
 * @param {(this: HTMLInputElement, ev: KeyboardEvent) => void} [options.onKeydown]
 * @param {null | Partial<Record<"search", Omit<HTMLOptions<"input">, "tag">>>} htmlOptions
 * @returns {HTMLInputElement} - The newly created search input
 */
declare function ElementCreateSearchInput(id: string | null, dataCallback: (searchInput: HTMLInputElement) => Iterable<string>, options?: {
    value?: string;
    parent?: Node;
    maxLength?: number;
    minLength?: number;
    size?: number;
    placeholder?: string;
    name?: string;
    disabled?: boolean;
    spellcheck?: boolean;
    pattern?: string | RegExp;
    onInput?: (this: HTMLInputElement, ev: Event) => void;
    onKeydown?: (this: HTMLInputElement, ev: KeyboardEvent) => void;
}, htmlOptions?: null | Partial<Record<"search", Omit<HTMLOptions<"input">, "tag">>>): HTMLInputElement;
/**
 * Namespace for creating HTML buttons
 * @namespace
 */
declare var ElementButton: {
    /**
     * @private
     * @readonly
     */
    _TooltipPositions: Readonly<{
        left: "button-tooltip-left";
        right: "button-tooltip-right";
        top: "button-tooltip-top";
        bottom: "button-tooltip-bottom";
    }>;
    /**
     * @private
     * @readonly
     */
    _LabelPositions: Readonly<{
        top: "button-label-top";
        center: "button-label-center";
        bottom: "button-label-bottom";
        left: "button-label-left";
        right: "button-label-right";
    }>;
    /**
     * @private
     * @type {(this: HTMLButtonElement, ev: KeyboardEvent) => void}
     */
    _KeyDown: (this: HTMLButtonElement, ev: KeyboardEvent) => void;
    /**
     * @private
     * @type {(this: HTMLButtonElement, ev: KeyboardEvent) => void}
     */
    _KeyUp: (this: HTMLButtonElement, ev: KeyboardEvent) => void;
    _GetClickTouchListeners: () => {
        click: (this: HTMLButtonElement, ev: PointerEvent) => void;
        touchend: (this: HTMLButtonElement, ev: TouchEvent) => void;
        touchmove: (this: HTMLButtonElement, ev: TouchEvent) => void;
        touchstart: (this: HTMLButtonElement, ev: TouchEvent) => void;
        blur: (this: HTMLButtonElement, ev: FocusEvent) => void;
        bcTouchHold: (this: HTMLButtonElement, ev: PointerEvent) => void;
        touchcancel: (this: HTMLButtonElement, ev: TouchEvent) => void;
    };
    /**
     * Navigate the passed elements children in a depth-first search manner,
     * yielding all elements matching the `query` selector and whose parent does _not_ satisify the passed `filter`
     * @param {Element} root
     * @param {string} query
     * @param {(el: Element) => boolean} filter
     * @returns {Generator<Element, void>}
     */
    _QueryDFS: (root: Element, query: string, filter: (el: Element) => boolean) => Generator<Element, void>;
    /**
     * Click event listener for radio buttons.
     * @see https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Roles/radio_role
     * @see https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Roles/menuitemradio_role
     * @private
     * @type {(this: HTMLButtonElement, ev: Event) => void}
     */
    _ClickRadio: (this: HTMLButtonElement, ev: Event) => void;
    /**
     * Click event listener for spin buttons.
     * @see https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Roles/spinbutton_role
     * @private
     * @type {(this: HTMLButtonElement, ev: PointerEvent) => void}
     */
    _ClickSpin: (this: HTMLButtonElement, ev: PointerEvent) => void;
    /**
     * Keydown event listener for spin buttons.
     * @see https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Roles/spinbutton_role
     * @private
     * @type {(this: HTMLButtonElement, ev: KeyboardEvent) => void}
     */
    _KeyDownSpin: (this: HTMLButtonElement, ev: KeyboardEvent) => void;
    /**
     * @this {HTMLElement}
     * @param {KeyboardEvent} ev
     */
    _KeyDownRadio: (this: HTMLElement, ev: KeyboardEvent) => void;
    /**
     * Click event listener for checkbox buttons.
     * @private
     * @type {(this: HTMLButtonElement, ev: Event) => void}
     */
    _ClickCheckbox: (this: HTMLButtonElement, ev: Event) => void;
    /**
     * @private
     * @param {string} id
     * @param {string} [img]
     * @param {null | string} [imgColor]
     * @param {Omit<HTMLOptions<"img" | "div">, "tag">} [options]
     * @returns {HTMLImageElement | HTMLDivElement | null}
     */
    _ParseImage: (id: string, img?: string, imgColor?: null | string, options?: Omit<HTMLOptions<"img" | "div">, "tag">) => HTMLImageElement | HTMLDivElement | null;
    /**
     * @private
     * @param {string} id
     * @param {ElementButton.StaticNode} [label]
     * @param {"top" | "center" | "bottom" | "left" | "right"} [position]
     * @param {Omit<HTMLOptions<"span">, "tag">} [options]
     * @returns {null | HTMLSpanElement}
     */
    _ParseLabel: (id: string, label?: ElementButton.StaticNode, position?: "top" | "center" | "bottom" | "left" | "right", options?: Omit<HTMLOptions<"span">, "tag">) => null | HTMLSpanElement;
    /**
     * Parse the passed icon list, returning its corresponding `<img>` grid and tooltip if non-empty
     * @param {string} id - The ID of the parent element
     * @param {readonly (InventoryIcon | ElementButton.CustomIcon | null | undefined)[]} [icons] - The (optional) list of icons
     * @returns {null | { iconGrid: HTMLDivElement, tooltip: [HTMLSpanElement, HTMLElement] }} - `null` if the provided icon list is empty and otherwise an object containing the icon grid and a icon-specific tooltip
     */
    _ParseIcons: (id: string, icons?: readonly (InventoryIcon | ElementButton.CustomIcon | null | undefined)[]) => null | {
        iconGrid: HTMLDivElement;
        tooltip: [HTMLSpanElement, HTMLElement];
    };
    /**
     * @private
     * @param {string} id
     * @param {"left" | "right" | "top" | "bottom"} [position]
     * @param {readonly (null | undefined | string | Node | HTMLOptions<any>)[]} [children]
     * @param {Omit<HTMLOptions<"div">, "tag">} [options]
     * @returns {null | HTMLDivElement}
     */
    _ParseTooltip: (id: string, position?: "left" | "right" | "top" | "bottom", children?: readonly (null | undefined | string | Node | HTMLOptions<any>)[], options?: Omit<HTMLOptions<"div">, "tag">) => null | HTMLDivElement;
    /**
     * Set the `[role]` attribute of the passed button
     * @param {HTMLButtonElement} button
     * @param {null | ElementButton.Options["role"]} role
     * @param {null | { force?: boolean }} options
     */
    SetRole: (button: HTMLButtonElement, role: null | ElementButton.Options["role"], options?: null | {
        force?: boolean;
    }) => void;
    /**
     * Create a generic button.
     * @param {null | string} id - The ID of the to-be created search button
     * @param {null | ((this: HTMLButtonElement, ev: PointerEvent) => any)} onClick - The click event listener to-be attached to the tooltip
     * @param {null | ElementButton.Options} [options] - High level options for the to-be created button
     * @param {Partial<Record<"button" | "tooltip" | "img" | "label", Omit<HTMLOptions<any>, "tag">>>} [htmlOptions] - Additional low-level {@link ElementCreate} options to-be applied to the either the button or tooltip
     * @returns {HTMLButtonElement} - The created button
     */
    Create: (id: null | string, onClick: null | ((this: HTMLButtonElement, ev: PointerEvent) => any), options?: null | ElementButton.Options, htmlOptions?: Partial<Record<"button" | "tooltip" | "img" | "label", Omit<HTMLOptions<any>, "tag">>>) => HTMLButtonElement;
    /**
     * Create a button for an asset or item, including image, label and icons.
     * @param {string | null} idPrefix - The ID of the to-be created search button
     * @param {Asset | Item} asset - The asset (or item) for which to create a button
     * @param {null | Character} C - The character wearing the asset/item (if any)
     * @param {null | ((this: HTMLButtonElement, ev: PointerEvent) => any)} onClick - The click event listener to-be attached to the tooltip
     * @param {null | ElementButton.Options} [options] - High level options for the to-be created button
     * @param {null | Partial<Record<"button" | "tooltip" | "img" | "label", Omit<HTMLOptions<any>, "tag">>>} htmlOptions - Additional low-level {@link ElementCreate} options to-be applied to the either the button or tooltip
     * @returns {HTMLButtonElement} - The created button
     */
    CreateForAsset: (idPrefix: string | null, asset: Asset | Item, C: null | Character, onClick: null | ((this: HTMLButtonElement, ev: PointerEvent) => any), options?: null | ElementButton.Options, htmlOptions?: null | Partial<Record<"button" | "tooltip" | "img" | "label", Omit<HTMLOptions<any>, "tag">>>) => HTMLButtonElement;
    /**
     * @param {CraftingPartialItem} craft
     * @returns {HTMLElement[]}
     */
    CreateCraftTooltipContent: (craft: CraftingPartialItem) => HTMLElement[];
    /**
     * Create a button for an activity, including image, label and icons.
     * @param {string | null} idPrefix - The ID of the to-be created search button
     * @param {ItemActivity} activity - The activity for which to create a button
     * @param {Character} C - The target character of the activity
     * @param {(this: HTMLButtonElement, ev: PointerEvent) => any} onClick - The click event listener to-be attached to the tooltip
     * @param {null | ElementButton.Options} [options] - High level options for the to-be created button
     * @param {null | Partial<Record<"button" | "tooltip" | "img" | "label", Omit<HTMLOptions<any>, "tag">>>} htmlOptions - Additional low-level {@link ElementCreate} options to-be applied to the either the button or tooltip
     * @returns {HTMLButtonElement} - The created button
     */
    CreateForActivity: (idPrefix: string | null, activity: ItemActivity, C: Character, onClick: (this: HTMLButtonElement, ev: PointerEvent) => any, options?: null | ElementButton.Options, htmlOptions?: null | Partial<Record<"button" | "tooltip" | "img" | "label", Omit<HTMLOptions<any>, "tag">>>) => HTMLButtonElement;
    /**
     * Reload the icons of the passed {@link ElementButton.CreateForAsset} button based on the items & characters current state.
     * @param {HTMLButtonElement} button - The button in question
     * @param {Asset | Item} asset - The asset (or item) for linked to the button
     * @param {null | Character} C - The character wearing the asset/item (if any)
     * @returns {boolean} - Whether the icons were updated or not
     */
    ReloadAssetIcons: (button: HTMLButtonElement, asset: Asset | Item, C: null | Character) => boolean;
    /**
     * Set the src of the button's image (`.button-image`).
     *
     * Supports both `<img>`- and `<div role="img">`-style button images.
     * @param {ElementHelp.ElementOrId} button The button in question  (`.button`) or its image  (`.button-image`). May be specified either as an element or its ID.
     * @param {string} src The new image source
     * @returns {null | HTMLElement} The updated `.button-image` element or null if it cannot be found
     */
    SetImage: (button: ElementHelp.ElementOrId, src: string) => null | HTMLElement;
    /**
     * Get the src of the button's image (`.button-image`).
     *
     * Supports both `<img>`- and `<div role="img">`-style button images.
     * @param {ElementHelp.ElementOrId} button The button in question  (`.button`) or its image  (`.button-image`). May be specified either as an element or its ID.
     * @returns {null | string} The src of the `.button-image` represented in a {@link HTMLImageElement.src}-compatible format or null if it cannot be found/is empty.
     */
    GetImage: (button: ElementHelp.ElementOrId) => null | string;
};
/**
 * Namespace for constructing menu bars
 * @namespace
 */
declare var ElementMenu: {
    /**
     * @private
     * @type {WeakMap<Element, MutationObserver>}
     */
    _observers: WeakMap<Element, MutationObserver>;
    /**
     * @private
     * @satisfies {MutationCallback}
     * @param {readonly { addedNodes: (readonly Node[]) | NodeList, target: Node }[]} mutationList
     */
    _osbserverCallback: (mutationList: readonly {
        addedNodes: (readonly Node[]) | NodeList;
        target: Node;
    }[]) => void;
    /**
     * KeyDown event listener that implements menubar-style keyboard navigation
     * @this {HTMLElement}
     * @param {KeyboardEvent} ev
     */
    _KeyDown: (this: HTMLElement, ev: KeyboardEvent) => void;
    /**
     * Construct a menubar of button elements
     * @example
     * <div id={id} role="menubar">
     *     <button role="menuitem" />
     *     <input role="menuitem" type="text" />
     *     <button role="menuitem" aria-haspopup="menu">
     *         <div style={ display: "none" }>
     *             <button role="menuitem" />
     *             <button role="menuitem" />
     *             ...
     *         </div>
     *     </button>
     *     ...
     * </div>
     * @param {string | null} id - The menu's ID
     * @param {readonly (string | Node | HTMLOptionsUnion)[]} menuItems - The menu's content.
     * Any `<button>` element without a role (regardless of nesting) will be assigned the `menuitem` role and thus be elligble for menu-style navigation.
     * Buttons that open a sub-menu _must_ have the `aria-haspopup: "menu"` attribute set and must be able to do so via a click action.
     * @param {object} [options]
     * @param {"ltr" | "rtl"} [options.direction] - The direction of the menu. Should match the value of the CSS `direction` property if provided
     * @param {"menubar" | "menu"} [options.role] - The role of the menu/menubar
     * @param {null | Partial<Record<"menu", Omit<HTMLOptions<any>, "tag">>>} [htmlOptions] - Additional {@link ElementCreate} options to-be applied to the respective (child) element
     * @returns {HTMLDivElement} - The menu
     */
    Create: (id: string | null, menuItems: readonly (string | Node | HTMLOptionsUnion)[], options?: {
        direction?: "ltr" | "rtl";
        role?: "menubar" | "menu";
    }, htmlOptions?: null | Partial<Record<"menu", Omit<HTMLOptions<any>, "tag">>>) => HTMLDivElement;
    /**
     * Append a menuitem to the passed menubar
     * @param {HTMLElement} menu - The menubar
     * @param {readonly HTMLElement[]} menuitems - The to-be prepended menuitem
     * @deprecated - Fully equivalent to {@link HTMLElement.append}
     */
    AppendButton: (menu: HTMLElement, ...menuitems: readonly HTMLElement[]) => void;
    /**
     * Prepend a menuitem to the passed menubar
     * @param {HTMLElement} menu - The menubar
     * @param {readonly HTMLElement[]} menuitems - The to-be prepended menuitem
     * @deprecated - Fully equivalent to {@link HTMLElement.prepend}
     */
    PrependItem: (menu: HTMLElement, ...menuitems: readonly HTMLElement[]) => void;
};
/**
 * Namespace for creating DOM checkboxes.
 */
declare var ElementCheckbox: {
    /**
     * @private
     * @type {(this: HTMLInputElement, ev: Event) => void}
     */
    _change: (this: HTMLInputElement, ev: Event) => void;
    /**
     * Construct and return a DOM checkbox element (`<input type="checkbox">`)
     * @param {null | string} [id] - The ID of the element, or `null` if one must be assigned automatically
     * @param {null | ((this: HTMLInputElement, ev: Event) => any)} [onChange] - The change event listener to-be fired upon checkbox clicks
     * @param {null | ElementCheckbox.Options} [options] - High level options for the to-be created checkbox
     * @param {null | Partial<Record<"checkbox", Omit<HTMLOptions<any>, "tag">>>} [htmlOptions] - Additional {@link ElementCreate} options to-be applied to the respective (child) element
     * @returns {HTMLInputElement}
     */
    Create: (id?: null | string, onChange?: null | ((this: HTMLInputElement, ev: Event) => any), options?: null | ElementCheckbox.Options, htmlOptions?: null | Partial<Record<"checkbox", Omit<HTMLOptions<any>, "tag">>>) => HTMLInputElement;
    /**
     * Construct and return a DOM pair of checkbox and label elements
     * @example
     * <label class="checkbox-pair">
     *   <input type="checkbox" id="checkbox" class="checkbox">
     *   <span id="checkbox-label" for="checkbox">Label</label>
     * </div>
     * @param {null | string} id - The ID of the element, or `null` if one must be assigned automatically
     * @param {string | Node | HTMLOptionsUnion} label - The label of the checkbox
     * @param {null | ((this: HTMLInputElement, ev: Event) => any)} onChange - The change event listener to-be fired upon checkbox clicks
     * @param {null | ElementCheckbox.LabelOptions} options - High level options for the to-be created checkbox
     * @param {null | Partial<Record<"checkbox" | "label" | "container", Omit<HTMLOptions<any>, "tag">>>} htmlOptions - Additional {@link ElementCreate} options to-be applied to the respective (child) element
     * @returns {HTMLLabelElement}
     */
    CreateLabelled: (id: null | string | undefined, label: string | Node | HTMLOptionsUnion, onChange?: null | ((this: HTMLInputElement, ev: Event) => any), options?: null | ElementCheckbox.LabelOptions, htmlOptions?: null | Partial<Record<"checkbox" | "label" | "container", Omit<HTMLOptions<any>, "tag">>>) => HTMLLabelElement;
};
/**
 * Namespace for creating text-based elements
 */
declare var ElementText: {
    /**
     * Creates a paragraph node, optionally describing another element
     * @param {string} contents
     * @param {{ describes?: string | HTMLElement } | undefined} opts
     * @returns {HTMLParagraphElement}
     */
    CreateNote: (contents: string, opts?: {
        describes?: string | HTMLElement;
    } | undefined) => HTMLParagraphElement;
    /**
     * Creates a hint button with a tooltip
     * @param {string | null} id
     * @param {string} tooltip
     * @param {"left" | "right" | "top" | "bottom"} [tooltipPosition]
     * @returns {HTMLButtonElement}
     */
    CreateHint: (id: string | null, tooltip: string, tooltipPosition?: "left" | "right" | "top" | "bottom") => HTMLButtonElement;
};
/**
 * Returns the element's document- or shadow-root.
 *
 * If an element is not part of the DOM tree, thus lacking a document- or shadow-root, then {@link document} is returned.
 * @param {Node} elem
 * @returns {Document | ShadowRoot}
 */
declare function ElementGetRoot(elem: Node): Document | ShadowRoot;
/**
 * Return whether an element is visible or not.
 *
 * Approximate polyfill of [`Element.checkVisibility()`](https://developer.mozilla.org/en-US/docs/Web/API/Element/checkVisibility),
 * as its browser support is still somewhat limited (~88% at the time of writing).
 * @param {Element} el - The element in question
 * @param {CheckVisibilityOptions} [options] - Additional options to-be passed to `Element.checkVisibility()`
 * @returns {boolean} - Whether the passed element is visible or not
 */
declare function ElementCheckVisibility(el: Element, options?: CheckVisibilityOptions): boolean;
/**
 * Get an element by its ID or DOM element reference, returning null if it does not exist.
 * @param {ElementHelp.ElementOrId | null} elementOrId
 * @returns {HTMLElement | null}
 */
declare function ElementWrap(elementOrId: ElementHelp.ElementOrId | null): HTMLElement | null;
/**
 * Scales a given height value relative to the current canvas height.
 * @param {number} height
 * @returns {number}
 */
declare function ElementCanvasScaledHeight(height: number): number;
/**
 * Scales a given width value relative to the current canvas width.
 * @param {number} width
 * @returns {number}
 */
declare function ElementCanvasScaledWidth(width: number): number;
/**
 * Calculates the Y position on the canvas in pixels, accounting for anchor alignment.
 * @param {number} yPos
 * @param {ElementHelp.AnchorY} anchorPosition
 * @returns {number}
 */
declare function ElementCanvasScaledY(yPos: number, anchorPosition?: ElementHelp.AnchorY): number;
/**
 * Calculates the X position on the canvas in pixels, accounting for anchor alignment.
 * @param {number} xPos
 * @param {ElementHelp.AnchorX} anchorPosition
 * @returns {number}
 */
declare function ElementCanvasScaledX(xPos: number, anchorPosition?: ElementHelp.AnchorX): number;
/**
 * Positions an HTML element on the canvas relative to a specified anchor.
 * @param {ElementHelp.ElementOrId} elementOrId
 * @param {number} xPos
 * @param {number} yPos
 * @param {ElementHelp.AnchorXY} [anchorPosition]
 */
declare function ElementSetPosition(elementOrId: ElementHelp.ElementOrId, xPos?: number, yPos?: number, anchorPosition?: ElementHelp.AnchorXY): void;
/**
 * Sets the width and/or height of an element relative to the canvas scale.
 * @param {ElementHelp.ElementOrId} elementOrId
 * @param {number | null} width
 * @param {number | null} height
 */
declare function ElementSetSize(elementOrId: ElementHelp.ElementOrId, width?: number | null, height?: number | null): void;
/**
 * Sets the font size of an element scaled relative to the smaller canvas dimension.
 * @param {ElementHelp.ElementOrId} elementOrId
 * @param {number | 'auto'} [targetFontSize] The target font size (px units) as to be scaled by the canvas size. `"auto"` is equivalent to `40`.
 */
declare function ElementSetFontSize(elementOrId: ElementHelp.ElementOrId, targetFontSize?: number | 'auto'): void;
/** A namespace for adding touch-based swiping behavior to elements */
declare var ElementSwipe: {
    /**
     * @param {HTMLElement} elem
     * @param {null | ElementSwipe.Options} options
     */
    setListeners(elem: HTMLElement, options?: null | ElementSwipe.Options): void;
};
/**
 * Namespace with helper functions for creating DOM-based screens
 * @namespace
 */
declare var ElementDOMScreen: {
    /**
     * Construct and return a template for a basic DOM screen.
     *
     * Important points:
     * - Screen dimensions of `[x, 0, y, 1000]` are generally recommended
     * - The standard child elements of the to-be returned screen _may_ freely be moved around in the DOM tree as one sees fit
     * - The standard child elements of the to-be returned screen _should_ not be removed; do so at your own risk. They _may_ remain unused however.
     * @example
     * <div id="my-fancy-id" class="screen">
     *     <!--
     *         The first row: a banner containing a menubar,
     *         the latter of which _should_ contain an exit button as its first entry
     *     -->
     *     <header class="screen-header">
     *         <div role="menubar" />
     *     </header>
     *
     *     <!--
     *         The second row: the screen's main heading/label/description
     *         and a dedicated field for anyand all temporary status messages (see `ElementDOMScreen.SetStatus()`)
     *     -->
     *     <hgroup class="screen-hgroup">
     *         <h1 />
     *         <p role="status" />
     *     </hgroup>
     *
     *     <div class="screen-main-container">
     *         <aside class="screen-aside-l" />
     *         <!--
     *             The third and final row: a scrollable section with the main content of the screen.
     *             As a rule of thumb, it is recommended to embed the immediate child elements into some sort of
     *             grouping element like `<fieldset>`, `<section>` and/or `<article>`.
     *         -->
     *         <main class="screen-main" />
     *         <aside class="screen-aside-r" />
     *     </div>
     * </div>
     * @param {string} id - The ID of the screen
     * @param {null | ElementDOMScreen.TemplateOptions} options - Further customization options
     * @param {null | Partial<Record<"shadowRoot" | "screen" | "mainContainer" | "center" | "left" | "right" | "header" | "heading" | "hgroup" | "menubar", Omit<HTMLOptions<any>, "tag">>>} [htmlOptions] - Additional low-level {@link ElementCreate} options to-be applied to the either the button or tooltip
     * @returns {HTMLDivElement} - The newly created DOM screen
     */
    getTemplate(id: string, options?: null | ElementDOMScreen.TemplateOptions, htmlOptions?: null | Partial<Record<"shadowRoot" | "screen" | "mainContainer" | "center" | "left" | "right" | "header" | "heading" | "hgroup" | "menubar", Omit<HTMLOptions<any>, "tag">>>): HTMLDivElement;
    /**
     * A weakmap mapping `[role='status']` elements to their respective {@link setTimeout} IDs.
     * See {@link ElementDOMScreen.SetStatus}
     * @private
     * @type {WeakMap<Element, number>}
     */
    _statusIDMap: WeakMap<Element, number>;
    /**
     * Timer handler for {@link ElementDOMScreen.SetStatus}
     * @private
     * @satisfies {TimerHandler}
     * @param {Element} headingElem The screen's `h1` element
     * @param {Element} statusElem The screen's `[role='status']` element
     */
    _setStatusTimerHandler(headingElem: Element, statusElem: Element): void;
    /**
     * Set a temporary status message for the screen.
     * @param {ElementHelp.ElementOrId} root The screen on which the status is the be set; it _must_ contain a single `h1` and `[role='status']` element
     * @param {string | Element | readonly (string | Element)[]} status The to-be displayed status message
     * @param {number} timeout How long the status message should be shown in ms; defaults to 5000 ms
     */
    setStatus(root: ElementHelp.ElementOrId, status: string | Element | readonly (string | Element)[], timeout?: number): void;
    /**
     * Clear the temporary status message of the passed screen.
     * @param {ElementHelp.ElementOrId} root The screen on which the status is the be removed; it _must_ contain a single `h1` and `[role='status']` element
     */
    clearStatus(root: ElementHelp.ElementOrId): void;
    /**
     * Set the persistent heading of a screen.
     * @param {ElementHelp.ElementOrId} root The screen on which the heading is the be set
     * @param {string | Element | readonly (string | Element)[]} heading The to-be displayed heading content. Note that headings may only ever contain [flow content](https://developer.mozilla.org/en-US/docs/Web/HTML/Guides/Content_categories#flow_content)
     */
    setHeading(root: ElementHelp.ElementOrId, heading: string | Element | readonly (string | Element)[]): void;
};
/**
 * Namespace for `<input type="text">`, `<input type="number">`, `<input type="password">`, and `<textarea>`.
 * @namespace
 */
declare var ElementInput: {
    /**
     * DOM tag for each supported control.
     * Textarea is the only non-input; extend {@link ElementInput.TagFor} when that changes.
     * @private
     * @type {Readonly<{ [T in ElementInput.KnownType]: ElementInput.TagFor<T> }>}
     */
    _tags: Readonly<{ [T in ElementInput.KnownType]: ElementInput.TagFor<T>; }>;
    /**
     * @overload
     * @param {string | null} [id]
     * @param {null | ElementInput.TextOptions | ElementInput.NumberOptions} [options]
     * @param {null | Partial<Omit<HTMLOptions<"input">, "tag">>} [htmlOptions]
     * @returns {HTMLInputElement}
     */
    /**
     * @overload
     * @param {string | null} [id]
     * @param {ElementInput.TextAreaOptions} options
     * @param {null | Partial<Omit<HTMLOptions<"textarea">, "tag">>} [htmlOptions]
     * @returns {HTMLTextAreaElement}
     */
    /**
     * @overload
     * @param {string | null} [id]
     * @param {ElementInput.SharedOptions} options
     * @param {null | Partial<Omit<HTMLOptions<any>, "tag">>} [htmlOptions]
     * @returns {HTMLInputElement | HTMLTextAreaElement}
     */
    /**
     * Create a text, number, password, or textarea control.
     *
     * The control is left detached unless a parent is passed. `htmlOptions.input` is applied on top of `options`:
     * its attributes and event listeners replace the matching high-level values, including the number blur/wheel listeners.
     * Password controls default `spellcheck` to `"false"`.
     * @param {string | null} [id] - The control's id. Generated when nullish.
     * @param {null | ElementInput.Options} [options] - High-level options for the to-be created control..
     * @param {null | Partial<Omit<HTMLOptions<"input" | "textarea">, "tag">>} [htmlOptions] - Additional low-level {@link ElementCreate} options to-be applied to the control..
     * @returns {HTMLInputElement | HTMLTextAreaElement}
     */
    Create(id?: string | null, options?: null | ElementInput.Options, htmlOptions?: null | Partial<Omit<HTMLOptions<"input" | "textarea">, "tag">>): HTMLInputElement | HTMLTextAreaElement;
};
/**
 * Given an HTML element, reduce its font size until it fully fits into its visual width
 * @param {HTMLElement | Element} el
 */
declare function ElementFitText(el: HTMLElement | Element): void;
/**
 * Namespace for unpacking ID lists into their corresponding elements.
 *
 * Used retrieving elements referenced in attributes such as `aria-controls` and `aria-owns`, which consist of space-separated element IDs.
 */
declare var ElementUnpackIDs: {
    /**
     * Convert a list of IDs into their corresponding elements.
     * @template {HTMLElement} [T=HTMLElement]
     * @param {readonly string[]} list The list of element IDs
     * @param {null | ElementUnpackIDs.Options<T>} [options] Further options
     * @returns {T[]} The list of elements (may or may not be shorter than the ID list)
     */
    fromList: <T extends HTMLElement = HTMLElement>(list: readonly string[], options?: null | ElementUnpackIDs.Options<T>) => T[];
    /**
     * Convert a space-separated stringified ID list into their corresponding elements.
     * @template {HTMLElement} [T=HTMLElement]
     * @param {string} string The stringified list of comma-separated element IDs
     * @param {null | ElementUnpackIDs.Options<T>} [options] Further options
     * @returns {T[]} The list of elements (may or may not be shorter than the ID list)
     */
    fromString: <T extends HTMLElement = HTMLElement>(string: string, options?: null | ElementUnpackIDs.Options<T>) => T[];
    /**
     * Grab an attribute containing a space-separated stringified ID list and convert them into their corresponding elements.
     * @template {HTMLElement} [T=HTMLElement]
     * @param {Element} element The element
     * @param {string} attrName The name of the attribute with the element IDs
     * @param {null | Exclude<ElementUnpackIDs.Options<T>, "root">} [options] Further options
     * @returns {T[]} The list of elements (may or may not be shorter than the ID list)
     */
    fromAttribute: <T extends HTMLElement = HTMLElement>(element: Element, attrName: string, options?: null | Exclude<ElementUnpackIDs.Options<T>, "root">) => T[];
};
/** Namespace with helpers for highlighting elements based on search queries */
declare var ElementSearchQuery: {
    /**
     * Highlight search query matches within the passed elements using `<em class="highlight">`, returning a list of all highlighted elements
     * @template {Element} T
     * @param {(readonly T[]) | NodeListOf<T>} elements The list of to-be elements whose textContent is to be matched
     * @param {string} query The search query
     * @param {null | ElementSearchQuery.Options} [options] Further options
     * @returns {T[]} The matched elements
     */
    highlight: <T extends Element>(elements: (readonly T[]) | NodeListOf<T>, query: string, options?: null | ElementSearchQuery.Options) => T[];
    /**
     * Clear all query matches from the passed elements. Equivalent to passing an empty string query to {@link highlight}.
     * @template {Element} T The list of to-be elements whose textContent is to be matched
     * @param {(readonly T[]) | NodeListOf<T>} elements
     * @returns {T[]} The matched elements
     */
    clear: <T extends Element>(elements: (readonly T[]) | NodeListOf<T>) => T[];
    /**
     * @private
     * @param {string} textContent
     * @param {RegExp} pattern
     * @param {ElementSearchQuery.Options} options
     * @returns {{ match: boolean, innerHTML: string }}
     */
    _getInnerHTML: (textContent: string, pattern: RegExp, options: ElementSearchQuery.Options) => {
        match: boolean;
        innerHTML: string;
    };
};
/**
 * HTML element for color tint pickers, functioning as some kind of 2D `<input type='range'>` input for selecting the color's saturation and brightness.
 */
declare class HTMLColorTintElement extends HTMLElement {
    static observedAttributes: string[];
    static formAssociated: boolean;
    /** @type {null | ElementInternals} */
    internals_: null | ElementInternals;
    /**
     * @private
     * @type {null | string}
     */
    private _pressedOldValue;
    constructor();
    connectedCallback(): void;
    /**
     * @param {string} name
     * @param {null | string} oldValue
     * @param {null | string} newValue
     */
    attributeChangedCallback(name: string, oldValue: null | string, newValue: null | string): void;
    /**
     * See {@link HTMLInputElement.disabled}
     * @type {boolean}
     */
    get disabled(): boolean;
    set disabled(value: boolean);
    /**
     * Get or set the color hue on a scale of 0 to 360.
     * @type {number}
     */
    get hue(): number;
    set hue(value: number);
    /**
     * Get or set the color saturation on a scale of 0 to 255.
     * @type {number}
     */
    get saturation(): number;
    set saturation(value: number);
    /**
     * Get or set the color brightness on a scale of 0 to 255.
     * @type {number}
     */
    get brightness(): number;
    set brightness(value: number);
    /**
     * Returns the error message that would be displayed if the user submits the form, or an empty string if no error message.
     * It also triggers the standard error message, such as "this is a required field".
     * The result is that the user sees validation messages without actually submitting.
     *
     * See {@link HTMLInputElement.validationMessage}
     * @type {string}
     */
    get validationMessage(): string;
    /**
     * Returns a ValidityState object that represents the validity states of an element.
     *
     * See {@link HTMLInputElement.validity}
     * @returns {ValidityState}
     */
    get validity(): ValidityState;
    /**
     * See {@link HTMLInputElement.reportValidity}
     * @returns {boolean}
     */
    reportValidity(): boolean;
    /**
     * Sets or retrieves the initial contents of the object.
     *
     * See {@link HTMLInputElement.defaultValue}
     * @type {string}
     */
    defaultValue: string;
    /**
     * @private
     * @type {Readonly<HSVColor>}
     */
    private _value;
    /**
     * Get or set the color {@link value} via an object with [HSV](https://en.wikipedia.org/wiki/HSL_and_HSV) color values.
     * All HSV values are expected to be normalized to the `[0, 1]` range.
     * @type {HSVColor}
     */
    get valueAsHSV(): HSVColor;
    set valueAsHSV(value: HSVColor);
    /**
     * Sets or retrieves the initial contents of the object.
     *
     * See {@link HTMLInputElement.value}
     * @type {HexColor}
     */
    get value(): HexColor;
    set value(value: HexColor);
    /**
     * Sets or retrieves the name of the object.
     *
     * See {@link HTMLInputElement.name}
     * @type {string}
     */
    get name(): string;
    set name(value: string);
    /**
     * Set the position the knob
     * @private
     * @param {number} left - The relative left position on a scale of 0-100
     * @param {number} top - The relative top position on a scale of 0-100
     */
    private _setKnobPosition;
    /**
     * Get the position the knob
     * @private
     * @returns {{ left: number, top: number }} - The position of the knob on a scale of 0-100
     */
    private _getKnobPosition;
}
/**
 * Sets an element's text content, skipping the write when it already matches.
 * @param {ElementHelp.ElementOrId | null} ElementOrId
 * @param {string} text
 * @returns {void} - Nothing
 */
declare function ElementSetText(ElementOrId: ElementHelp.ElementOrId | null, text: string): void;
/**
 * Sets the value of an input, select, or textarea, skipping the write when it already matches.
 * @param {ElementHelp.ElementOrId | null} ElementOrId
 * @param {string | number} value
 * @returns {void} - Nothing
 */
declare function ElementSetValue(ElementOrId: ElementHelp.ElementOrId | null, value: string | number): void;
/**
 * Sets the checked state of an input, skipping the write when it already matches.
 * @param {ElementHelp.ElementOrId | null} ElementOrId
 * @param {boolean} checked
 * @returns {void} - Nothing
 */
declare function ElementSetChecked(ElementOrId: ElementHelp.ElementOrId | null, checked: boolean): void;
