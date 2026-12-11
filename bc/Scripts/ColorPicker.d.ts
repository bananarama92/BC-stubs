/**
 * Callback to be executed upon exiting the color picker subscreen.
 * @type {null | ItemColorExitListener}
 */
declare let ColorPickerExitCallback: null | ItemColorExitListener;
/**
 * The input callback to be executed upon color or opacity changes.
 * This callback should be responsible for propagating the updated element state to external variables (_e.g._ {@link ItemColorState}).
 * @type {null | ColorPickerInitOptions["onInput"]}
 */
declare let ColorPickerInputCallback: null | ColorPickerInitOptions["onInput"];
/**
 * The default saved custom colors (see {@link GetDefaultSavedColors})
 * @type {HSVColor[]}
 */
declare var DefaultSavedColors: HSVColor[];
/** The number of colors a player is allowed to save (see {@link DefaultSavedColors} and {@link PlayerCharacter.SavedColors}) */
declare const ColorPickerNumSaved = 18;
/**
 * Parameters to be passed to {@link ColorPickerLoad}.
 * Do _not_ modify directly; use {@link ColorPickerInit} instead.
 * @type {null | Readonly<ColorPickerInitOptions>}
 */
declare let ColorPickerInitOptions: null | Readonly<ColorPickerInitOptions>;
/**
 * Gets the coordinates of the current event on the canvas
 * @deprecated
 * @param {MouseEvent|TouchEvent} Event - The touch/mouse event
 * @returns {{X: number, Y: number}} - Coordinates of the click/touch event on the canvas
 */
declare function ColorPickerGetCoordinates(Event: MouseEvent | TouchEvent): {
    X: number;
    Y: number;
};
/**
 * Hide the color picker from the canvas.
 * @returns {void} - Nothing
 */
declare function ColorPickerHide(): void;
/**
 * Draws the color picker on the canvas
 * @param {number} X - Coordinate on the X axis
 * @param {number} Y - Coordinate on the Y axis
 * @param {number} Width - Width of the color picker
 * @param {number} Height - Height of the color picker
 * @param {HTMLInputElement} Src - Input element that can contain a hex color code
 * @param {ItemColorExitListener} [Callback] - Callback to execute when the selected color changes
 * @returns {void} - Nothing
 * @deprecated
 */
declare function ColorPickerDraw(X: number, Y: number, Width: number, Height: number, Src: HTMLInputElement, Callback?: ItemColorExitListener): void;
/**
 * Parses a hex color code and converts it to a HSV object
 * @param {HexColor} Color - The RGB or RGBA hex color code
 * @param {HSVColor} [DefaultHSV] - The HSV to output if the color is not valid
 * @returns {HSVColor} - The HSV color from a hex color code
 * @see {@link https://gist.github.com/mjackson/5311256}
 */
declare function ColorPickerCSSToHSV(Color: HexColor, DefaultHSV?: HSVColor): HSVColor;
/**
 * Converts a HSV object into a valid hex code to use in the css
 * @param {HSVColor} HSV - HSV value to convert
 * @returns {HexColor} - Hex color code corresponding to the given HSV
 */
declare function ColorPickerHSVToCSS(HSV: HSVColor): HexColor;
/**
 * Translates a CSS hex color into the uppercase `#RRGGBB` and `[0, 1]` opacity used by the color picker.
 * `#RGB` is expanded. `#RRGGBBAA` keeps its alpha byte; shorter hex is fully opaque.
 * @param {string | undefined} color
 * @returns {null | { color: HexColor, opacity: number }} `null` when `color` is not a hex color
 */
declare function ColorPickerCSSToColor(color: string | undefined): null | {
    color: HexColor;
    opacity: number;
};
/**
 * Translates a color-picker color and `[0, 1]` opacity back into a CSS hex color.
 * Fully opaque colors omit the alpha byte.
 * @param {string} color
 * @param {number} opacity
 * @returns {null | HexColor} `null` when `color` is not a hex color or `opacity` is not a finite number
 */
declare function ColorPickerColorToCSS(color: string, opacity: number): null | HexColor;
/**
 * Returns the array of default colors for the list of favorite colors.
 * @returns {HSVColor[]} - Array of default colors
 */
declare function GetDefaultSavedColors(): HSVColor[];
/** Namespace for constructing and managing color pickers */
declare var ColorPicker: {
    /**
     * Element IDs for the {@link ColorPicker} namespace.
     * @readonly
     */
    ids: Readonly<{
        root: "color-picker";
    }>;
    /**
     * The default shape of the color picker screen
     * @readonly
     * @type {Readonly<RectTuple>}
     */
    defaultShape: Readonly<RectTuple>;
    /**
     * A weakmap mapping color picker root elements to their respective {@link ScreenResizeHandler} shape
     * @readonly
     * @private
     * @type {WeakMap<Element, Readonly<RectTuple>>}
     */
    _shapes: WeakMap<Element, Readonly<RectTuple>>;
    /**
     * @readonly
     */
    eventListeners: {
        /** @type {(this: HTMLInputElement | HTMLColorTintElement, ev: Event) => void} */
        inputColor: (this: HTMLInputElement | HTMLColorTintElement, ev: Event) => void;
        /** @type {(this: HTMLInputElement, ev: FocusEvent) => void} */
        focusColor: (this: HTMLInputElement, ev: FocusEvent) => void;
        /** @type {(this: HTMLInputElement | HTMLColorTintElement, ev: FocusEvent) => void} */
        blurColor: (this: HTMLInputElement | HTMLColorTintElement, ev: FocusEvent) => void;
        /**
         * Perform a color or opacity change originating from manually dispatched events by the underlying inputs.
         * Execute the logic on the fieldset because the states of the underlying inputs are _very_ strongly intertwined.
         *
         * See {@link ColorPicker.blurColor.inputItemColor} for the (default) callback responsible for coupling the input changes to `ItemColor...` variable states.
         * @type {(this: HTMLFieldSetElement, ev: Event) => void}
         */
        inputFieldset: (this: HTMLFieldSetElement, ev: Event) => void;
        /**
         * Load a saved color or revert back to the item's initial color
         * @type {(this: HTMLInputElement, ev: Event) => void}
         */
        changeRadio: (this: HTMLInputElement, ev: Event) => void;
        /**
         * Ensure that mouse clicks close the saved color menu.
         * Put this here rather than in `change` in order to prevent keyboard navigation from auto-closing the menu upon triggering a change.
         * @type {(this: HTMLInputElement, ev: PointerEvent) => void}
         */
        pointerupRadio: (this: HTMLInputElement, ev: PointerEvent) => void;
        /**
         * Ensure that `Enter` and `Space` key presses close the saved color menu while focused.
         * @type {(this: HTMLInputElement, ev: KeyboardEvent) => void}
         */
        keydownRadio: (this: HTMLInputElement, ev: KeyboardEvent) => void;
        /**
         * Save the current RGB color to the player's saved color list
         * @type {(this: HTMLButtonElement, ev: PointerEvent) => void}
         */
        clickSaveColor: (this: HTMLButtonElement, ev: PointerEvent) => void;
        /**
         * Exit the screen while triggering a save.
         * @type {(this: HTMLButtonElement, ev: PointerEvent) => void}
         */
        clickExit: (this: HTMLButtonElement, ev: PointerEvent) => void;
        /**
         * Revert to the item's default color and opacity.
         * @type {(this: HTMLButtonElement, ev: PointerEvent) => void}
         */
        clickReset: (this: HTMLButtonElement, ev: PointerEvent) => void;
        /**
         * Copy the current color.
         * @type {(this: HTMLButtonElement, ev: PointerEvent) => void}
         */
        clickCopy: (this: HTMLButtonElement, ev: PointerEvent) => void;
        /**
         * Paste the current color.
         * @type {(this: HTMLButtonElement, ev: PointerEvent) => void}
         */
        clickPaste: (this: HTMLButtonElement, ev: PointerEvent) => void;
        /**
         * The default input listener responsible for coupling any slider input changes to the states of `ColorPicker...` variables.
         * @type {ColorPickerInitOptions["onInput"]}
         */
        inputItemColor: ColorPickerInitOptions["onInput"];
        /**
         * Focusout listener for the saved color menu. Automatically closes the menu upon losing focus.
         * @type {(this: HTMLFieldSetElement, ev: FocusEvent) => void}
         */
        focusoutFieldset: (this: HTMLFieldSetElement, ev: FocusEvent) => void;
        /**
         * Click listener for opening the saved color menu.
         * @type {(this: HTMLButtonElement, ev: PointerEvent) => void}
         */
        clickComboBox: (this: HTMLButtonElement, ev: PointerEvent) => void;
        /**
         * Blur the label children upon receiving focus
         * @type {(this: HTMLElement, ev: FocusEvent) => void}
         */
        focusComboLabel: (this: HTMLElement, ev: FocusEvent) => void;
    };
    /**
     * Unpack and validate the {@link HTMLFieldSetElement.elements} of the passed `fieldset[name='color-picker']` element.
     * @private
     * @param {HTMLFieldSetElement} fieldset
     * @param {null | { checkValidity?: boolean }} options
     */
    _unpackColorPickerFieldset(fieldset: HTMLFieldSetElement, options?: null | {
        checkValidity?: boolean;
    }): {
        hue: HTMLInputElement;
        opacity: HTMLInputElement;
        tint: HTMLColorTintElement;
        output: HTMLInputElement;
        savedColorGroup: HTMLFieldSetElement;
        savedColorOutput: HTMLOutputElement;
        save: HTMLButtonElement;
    } | null;
    /**
     * @param {null | string} id
     * @param {readonly { value: string, label: string }[]} optionList
     * @returns {HTMLElement}
     */
    _getDropdownWidget(id: null | string, optionList: readonly {
        value: string;
        label: string;
    }[]): HTMLElement;
    /**
     * Construct a new fieldset with the main color input elements
     * @param {null | string} id - The ID of the element
     * @param {null | Pick<ColorPickerInitOptions, "colorState" | "onInput">} options
     * @returns {HTMLFieldSetElement} - The newly created color picker fieldset containing all interactive sliders and such
     */
    create(id: null | string, options?: null | Pick<ColorPickerInitOptions, "colorState" | "onInput">): HTMLFieldSetElement;
    /**
     * {@link ColorPicker.setColor} helper for parsing color values (be it stringified or as HSV)
     * @private
     * @param {Pick<ColorPickerColorInput, "colorString" | "hsv">} value
     * @param {null | HTMLInputElement} outputInput - Current text input, used when `value` carries neither a string nor an HSV color
     * @param {null | number} opacity - Opacity byte in `[0, 255]`. `255` and `null` leave the color without an alpha byte
     * @returns {{ hsv: null | HSVColor, output: string }}
     */
    _setColorParseColor(value: Pick<ColorPickerColorInput, "colorString" | "hsv">, outputInput: null | HTMLInputElement, opacity: null | number): {
        hsv: null | HSVColor;
        output: string;
    };
    /**
     * {@link ColorPicker.setColor} helper for parsing opacity values
     * @private
     * @param {Pick<ColorPickerColorInput, "opacity" | "colorString">} value
     * @param {null | HTMLInputElement} [opacityInput] - Slider whose min, max, and disabled state clamp the result. Omitted, the byte is clamped to `[0, 255]`
     * @param {null | { overrideEditOpacity?: boolean }} options
     * @returns {null | number}
     */
    _setColorParseOpacity(value: Pick<ColorPickerColorInput, "opacity" | "colorString">, opacityInput?: null | HTMLInputElement, options?: null | {
        overrideEditOpacity?: boolean;
    }): null | number;
    /**
     * Set the color and/or opacity of the passed color picker screen
     * @param {ElementHelp.ElementOrId} root - The color picker screen or its ID
     * @param {ColorPickerColorInput} value - The passed color (be it as string or HSV object) and opacity
     * @param {null | { overrideEditOpacity?: boolean, dispatch?: boolean }} options
     */
    setColor(root: ElementHelp.ElementOrId, value: ColorPickerColorInput, options?: null | {
        overrideEditOpacity?: boolean;
        dispatch?: boolean;
    }): void;
    /**
     * @private
     * @type {WeakMap<Element, Readonly<Pick<ItemColorStateType, "initialColors" | "initialOpacity">>>}
     * Object for storing the initial color & opacity state of each color picker `.screen`.
     * Need this as the DOM inputs can store up two values (`value` and `defaultValue`), but lacks an easy way of storing a third one (the initial value).
     *
     * Only really relevant when the picker is not backed by {@link ItemColorState}.
     */
    _initialStates: WeakMap<Element, Readonly<Pick<ItemColorStateType, "initialColors" | "initialOpacity">>>;
    /**
     * Get the color and opacity of the passed color picker screen
     * @param {ElementHelp.ElementOrId} root - The color picker screen or its ID
     * @returns {null | ItemColorExitState}
     */
    getColor(root: ElementHelp.ElementOrId): null | ItemColorExitState;
    /**
     * Toggle the `disabled` state of the passed color picker using {@link Element.toggleAttribute}-like semantics.
     * @param {ElementHelp.ElementOrId} root - The color picker screen or its ID
     * @param {null | boolean} force - Toggle the `disabled` attributes if unspecified or, if a boolean is passed, force the provided value
     * @returns {boolean} - The new `disabled` state
     */
    toggleDisabled(root: ElementHelp.ElementOrId, force?: null | boolean): boolean;
};
/**
 * Call {@link ColorPickerLoad} with the passed parameters and perform a resize.
 * @param {null | ColorPickerInitOptions} options - The load parameters
 * @returns {Promise<HTMLElement>} - The root element of the color picker subscreen
 */
declare function ColorPickerInit(options?: null | ColorPickerInitOptions): Promise<HTMLElement>;
/** @type {ScreenLoadHandler} */
declare function ColorPickerLoad(): Promise<void>;
/**
 * Reload and refresh the color picker based on the current item color data.
 * @param {null | ColorPickerInitOptions} options
 * @returns {null | Element} The passed element or, if a child of the screen, its `.screen` root
 */
declare function ColorPickerReload(options?: null | ColorPickerInitOptions): null | Element;
/** @type {ScreenResizeHandler} */
declare function ColorPickerResize(): void;
/** @type {ScreenUnloadHandler} */
declare function ColorPickerUnload(): void;
/**
 * @param {boolean} [forceExit]
 * @satisfies {ScreenExitHandler}
 */
declare function ColorPickerExit(forceExit?: boolean): void;
