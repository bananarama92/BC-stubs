/**
 * The main game canvas where everything will be drawn
 * @type {CanvasRenderingContext2D}
 */
declare let MainCanvas: CanvasRenderingContext2D;
declare const MainCanvasWidth = 2000;
declare const MainCanvasHeight = 1000;
declare const DEFAULT_FRAMERATE = 60;
/**
 * The global cache of images for Drawing.js
 * @type {ImageCache<ImageBitmap>}
 */
declare var DrawImageCache: ImageCache<ImageBitmap>;
/**
 * Temporary GPU-based canvas
 * @type {CanvasRenderingContext2D}
 */
declare let TempCanvas: CanvasRenderingContext2D;
/**
 * Temporary CPU-based canvas (for colorization)
 * @type {CanvasRenderingContext2D}
 */
declare let ColorCanvas: CanvasRenderingContext2D;
declare var BlindFlash: boolean;
/**
 * Whether a blindfold removal screen flash should _potentially_ be performed the next time the player character is refreshed.
 * Generally assigned by {@link InventoryRemove}.
 */
declare var BlindFlashQueue: boolean;
declare var DrawingBlindFlashTimer: number;
declare var DrawLastDarkFactor: number;
/**
 * A list of the characters that are drawn every frame
 * @type {Character[]}
 */
declare var DrawLastCharacters: Character[];
/**
 * A list of elements to draw at the end of the drawing process.
 * Mostly used for hovering button labels.
 * @type {(() => void)[]}
 */
declare var DrawHoverElements: (() => void)[];
/**
 * The last canvas position in format `[left, top, width, height]`
 * @type {RectTuple}
 */
declare var DrawCanvasPosition: RectTuple;
/**
 * An enum for the method for resizing custom backgrounds
 * @satisfies {Record<string, DrawingResizeMode>}
 */
declare var DrawingResizeMode: {
    Fill: 1;
    FillOriginalRatio: 2;
    ShowFullOriginalRatio: 3;
};
/**
 * A cache of the texture masks used to draw the character
 * @type {Map<string, HTMLCanvasElement>}
 */
declare let DrawCacheTextureAlphaMasks: Map<string, HTMLCanvasElement>;
/**
 * Converts a hex color string to a RGB color
 * @param {HexColor} color - Hex color to convert
 * @returns {RGBColor} - RGB color
 */
declare function DrawHexToRGB(color: HexColor): RGBColor;
/**
 * Converts a RGB color to a hex color string
 * @param {readonly [R: number, G: number, B: number]} color - RGB color to conver
 * @returns {HexColor} - Hex color string
 */
declare function DrawRGBToHex(color: readonly [R: number, G: number, B: number]): HexColor;
/**
 * Loads the canvas to draw on with its style and event listeners.
 * @returns {void} - Nothing
 */
declare function DrawLoad(): void;
/**
 * Decode image bytes into an ImageBitmap.
 *
 * `createImageBitmap` cannot decode SVG, and mods pass SVG icons in as
 * `data:` URLs. Those are drawn to a canvas first, at the SVG's own pixel
 * size, and the canvas is what becomes the bitmap.
 *
 * @param {Blob} blob
 * @returns {Promise<ImageBitmap>}
 */
declare function DrawDecodeImageBitmap(blob: Blob): Promise<ImageBitmap>;
/**
 * Returns the image's pixels from cache, starting its load if needed.
 *
 * @param {string} url - URL of the image
 * @returns {ImageBitmap | undefined} - The image's pixels, or undefined while it isn't available
 */
declare function DrawGetImage(url: string): ImageBitmap | undefined;
/**
 * Draws the glow under the arousal meter under the screen
 * @param {number} X - Position of the meter on the X axis
 * @param {number} Y - Position of the meter on the Y axis
 * @param {number} Zoom - Zoom factor
 * @param {number} Level - Current vibration level on a scale of 0 to 4. Must be INTEGER
 * @param {boolean} Animated - Whether or not animations should be played
 * @param {number} AnimFactor
 * @param {boolean} Orgasm - Whether or not the meter is in recover from orgasm mode
 * @param {CanvasRenderingContext2D} [Canvas] - Canvas to draw onto. Defaults to `MainCanvas`
 * @returns {void} - Nothing
 */
declare function DrawArousalGlow(X: number, Y: number, Zoom: number, Level: number, Animated: boolean, AnimFactor: number, Orgasm: boolean, Canvas?: CanvasRenderingContext2D): void;
/**
 * Draws the arousal meter on screen
 * @param {number} X - Position of the meter on the X axis
 * @param {number} Y - Position of the meter on the Y axis
 * @param {number} Zoom - Zoom factor
 * @param {number} Progress - Current progress of the arousal meter
 * @param {boolean} Automatic - Wheter or not the arousal is in automatic mode
 * @param {boolean} Orgasm - Whether or not the meter is in recover from orgasm mode
 * @param {CanvasRenderingContext2D} [Canvas] - Canvas to draw onto. Defaults to `MainCanvas`
 * @returns {void} - Nothing
 */
declare function DrawArousalThermometer(X: number, Y: number, Zoom: number, Progress: number, Automatic: boolean, Orgasm: boolean, Canvas?: CanvasRenderingContext2D): void;
/**
 * Draw the arousal meter next to the player if it is allowed by the character and visible for the player
 * @param {Character} C - Character for which to potentially draw the arousal meter
 * @param {number} X - Position of the meter on the X axis
 * @param {number} Y - Position of the meter on the Y axis
 * @param {number} Zoom - Zoom factor
 * @param {CanvasRenderingContext2D} [canvas] - Canvas to draw onto. Defaults to `MainCanvas`
 * @returns {void} - Nothing
 */
declare function DrawArousalMeter(C: Character, X: number, Y: number, Zoom: number, canvas?: CanvasRenderingContext2D): void;
declare function DrawCharacter(C: Character, X: number, Y: number, Zoom: number, options?: DrawCharacterOptions): void;
declare function DrawCharacter(C: Character, X: number, Y: number, Zoom: number, IsHeightResizeAllowed?: boolean, DestCanvas?: CanvasRenderingContext2D): void;
/**
 * Draw the character's name
 * @param {Character} C
 * @param {number} X
 * @param {number} Y
 * @param {number} Zoom
 * @param {object} [options]
 * @param {CanvasRenderingContext2D} [options.canvas]
 * @param {number} [options.fontSizeZoom]
 */
declare function DrawCharacterName(C: Character, X: number, Y: number, Zoom: number, options?: {
    canvas?: CanvasRenderingContext2D;
    fontSizeZoom?: number;
}): void;
/**
 * Draws an asset group zone outline over the character
 * @param {Character} C - Character for which to draw the zone
 * @param {readonly RectTuple[]} Zone - Zone to be drawn
 * @param {number} Zoom - Height ratio of the character
 * @param {number} X - Position of the character on the X axis
 * @param {number} Y - Position of the character on the Y axis
 * @param {number} HeightRatio - The displayed height ratio of the character
 * @param {string} Color - Color of the zone outline
 * @param {number} [Thickness] - Thickness of the outline
 * @param {string} [FillColor] - If non-empty, the color to fill the rectangle with
 * @param {CanvasRenderingContext2D} [canvas] - Canvas to draw onto. Defaults to `MainCanvas`
 * @returns {void} - Nothing
 */
declare function DrawAssetGroupZone(C: Character, Zone: readonly RectTuple[], Zoom: number, X: number, Y: number, HeightRatio: number, Color: string, Thickness?: number, FillColor?: string, canvas?: CanvasRenderingContext2D): void;
/**
 * Return a semi-transparent copy of a canvas
 * @param {HTMLCanvasElement} Canvas - source
 * @param {number} [Alpha] - transparency between 0-1
 * @returns {HTMLCanvasElement} - result
 */
declare function DrawAlpha(Canvas: HTMLCanvasElement, Alpha?: number): HTMLCanvasElement;
/**
 * Clears a rectangle on a canvas
 * @param {CanvasRenderingContext2D} Canvas - The canvas on which to clear rect
 * @param {number} x - Position of the image on the X axis
 * @param {number} y - Position of the image on the Y axis
 * @param {number} width - Width of the rectangle to clear
 * @param {number} height - Height of the rectangle to clear
 * @returns {void} - Nothing
 */
declare function DrawClearRect(Canvas: CanvasRenderingContext2D, x: number, y: number, width: number, height: number): void;
/**
 * Clears alpha masks on a canvas
 * @param {CanvasRenderingContext2D} Canvas - The canvas on which to clear rect
 * @param {number} X - X offset of where the masking should be done
 * @param {number} Y - Y offset of where the masking should be done
 * @param {readonly RectTuple[]} AlphaMasks - An array of alpha masks to apply
 */
declare function DrawClearAlphaMasks(Canvas: CanvasRenderingContext2D, X: number, Y: number, AlphaMasks: readonly RectTuple[]): void;
/**
 * Draws a zoomed image from a source to a specific canvas
 * @param {DrawSource} Source - URL of image or image itself
 * @param {CanvasRenderingContext2D} Canvas - Canvas on which to draw the image
 * @param {number} SX - The X coordinate where to start clipping
 * @param {number} SY - The Y coordinate where to start clipping
 * @param {number} SWidth - The width of the clipped image
 * @param {number} SHeight - The height of the clipped image
 * @param {number} X - Position of the image on the X axis
 * @param {number} Y - Position of the image on the Y axis
 * @param {number} Width - Width of the image
 * @param {number} Height - Height of the image
 * @param {boolean} [Invert] - Flips the image vertically
 * @returns {boolean} - whether the image was complete or not
 */
declare function DrawImageZoomCanvas(Source: DrawSource, Canvas: CanvasRenderingContext2D, SX: number, SY: number, SWidth: number, SHeight: number, X: number, Y: number, Width: number, Height: number, Invert?: boolean): boolean;
/**
 * Draws a resized image from a source to the main canvas
 * @param {DrawSource} Source - URL of image or image itself
 * @param {number} X - Position of the image on the X axis
 * @param {number} Y - Position of the image on the Y axis
 * @param {number} Width - Width of the image after being resized
 * @param {number} Height - Height of the image after being resized
 * @param {DrawOptions} [Options] Options to use when drawing
 * @returns {boolean} - whether the image was complete or not
 */
declare function DrawImageResize(Source: DrawSource, X: number, Y: number, Width: number, Height: number, Options?: DrawOptions): boolean;
/**
 * Draws a zoomed image from a source to a specific canvas
 * @param {DrawSource} Source - URL of the image
 * @param {CanvasRenderingContext2D} Canvas - Canvas on which to draw the image
 * @param {number} X - Position of the image on the X axis
 * @param {number} Y - Position of the image on the Y axis
 * @param {DrawOptions} [Options] Options to use when drawing
 * @returns {boolean} - whether the image was complete or not
 */
declare function DrawImageCanvas(Source: DrawSource, Canvas: CanvasRenderingContext2D, X: number, Y: number, Options?: DrawOptions): boolean;
/**
 * Draws a canvas to a specific canvas
 * @param {Exclude<DrawSource, string>} Img - Canvas to draw
 * @param {CanvasRenderingContext2D} Canvas - Canvas on which to draw the image
 * @param {number} X - Position of the image on the X axis
 * @param {number} Y - Position of the image on the Y axis
 * @param {readonly RectTuple[]} AlphaMasks - A list of alpha masks to apply to the asset
 * @param {readonly TextureAlphaMask[]} TextureAlphaMasks - A list of mask layers to apply to the asset
 * @param {DrawTransforms} [Transforms] - The layer's transformations
 * @returns {boolean} - whether the image was complete or not
 */
declare function DrawCanvas(Img: Exclude<DrawSource, string>, Canvas: CanvasRenderingContext2D, X: number, Y: number, AlphaMasks: readonly RectTuple[], TextureAlphaMasks: readonly TextureAlphaMask[], Transforms?: DrawTransforms): boolean;
/**
 * Draws an image from a source on the main canvas
 * @param {DrawSource} Source - URL of image or image itself
 * @param {number} X - Position of the image on the X axis
 * @param {number} Y - Position of the image on the Y axis
 * @param {boolean} [Invert] - Flips the image vertically
 * @returns {boolean} - whether the image was complete or not
 */
declare function DrawImage(Source: DrawSource, X: number, Y: number, Invert?: boolean): boolean;
/**
 * Applies texture masks to a canvas about to be drawn
 * @param {CanvasRenderingContext2D} destCanvas
 * @param {number} X - Position of the image on the X axis
 * @param {number} Y - Position of the image on the Y axis
 * @param {readonly TextureAlphaMask[]} TextureAlphaMasks
 */
declare function DrawApplyTextureAlphaMask(destCanvas: CanvasRenderingContext2D, X: number, Y: number, TextureAlphaMasks: readonly TextureAlphaMask[]): void;
/**
 * Draws an image on canvas, applying all options
 * @param {DrawSource} Source - URL of image or image itself
 * @param {CanvasRenderingContext2D} Canvas - Canvas on which to draw the image
 * @param {number} X - Position of the image on the X axis
 * @param {number} Y - Position of the image on the Y axis
 * @param {DrawOptions} [Options] - any extra options
 * @returns {boolean} - whether the image was complete or not
 */
declare function DrawImageEx(Source: DrawSource, Canvas: CanvasRenderingContext2D, X: number, Y: number, Options?: DrawOptions): boolean;
/**
 * Wrapping text in fragments to support languages that do not separate between words using space.
 * This function can also break between a long English word if somehow needed in the script.
 * @param {string} text - The text to be fragmented.
 * @param {number} maxWidth - The max width the text will be filled in.
 * @returns {string[]} - A list of string that being fragmented.
 */
declare function fragmentText(text: string, maxWidth: number): string[];
/**
 * Reduces the font size progressively until the text fits the wrap size
 * @param {string} Text - Text that will be drawn
 * @param {number} Width - Width in which the text must fit
 * @param {number} MaxLine - Maximum of lines the word can wrap for
 * @returns {void} - Nothing
 */
declare function GetWrapTextSize(Text: string, Width: number, MaxLine: number): void;
/**
 * Draws a word wrapped text in a rectangle
 * @param {string} Text - Text to draw
 * @param {number} X - Position of the rectangle on the X axis
 * @param {number} Y - Position of the rectangle on the Y axis
 * @param {number} Width - Width of the rectangle
 * @param {number} Height - Height of the rectangle
 * @param {string} ForeColor - Foreground color
 * @param {string} [BackColor] - Background color
 * @param {number} [MaxLine] - Maximum of lines the word can wrap for
 * @param {number} [LineSpacing] - The number of pixels between each lines (default to 23)
 * @param {"Center" | "Top" | null} Alignment - How the text should be alligned w.r.t. the Y position when wrapped over multiple lines
 * @returns {void} - Nothing
 */
declare function DrawTextWrap(Text: string, X: number, Y: number, Width: number, Height: number, ForeColor: string, BackColor?: string, MaxLine?: number, LineSpacing?: number, Alignment?: "Center" | "Top" | null): void;
/**
 * Draws a text element on the canvas that will fit on the specified width
 * @param {string} Text - Text to draw
 * @param {number} X - Position of the text on the X axis
 * @param {number} Y - Position of the text on the Y axis
 * @param {number} Width - Width in which the text has to fit
 * @param {string} Color - Color of the text
 * @param {string} [BackColor] - Color of the background
 * @returns {void} - Nothing
 */
declare function DrawTextFit(Text: string, X: number, Y: number, Width: number, Color: string, BackColor?: string): void;
/**
 * Gets the text size needed to fit inside a given width according to the current font.
 * This function is memoized because <code>MainCanvas.measureText(Text)</code> is a major resource hog.
 * @param {string} Text - Text to draw
 * @param {number} Width - Width in which the text has to fit
 * @returns {[string, number]} - Text to draw and its font size
 */
declare const DrawingGetTextSize: MemoizedFunction<(Text: string, width: number) => [text: string, size: number]>;
/**
 * Draws a text element on the canvas
 * @param {string} Text - Text to draw
 * @param {number} X - Position of the text on the X axis
 * @param {number} Y - Position of the text on the Y axis
 * @param {string} Color - Color of the text
 * @param {string} [BackColor] - Color of the background
 * @param {CanvasRenderingContext2D} [canvas] - Canvas to draw onto. Defaults to `MainCanvas`
 * @returns {void} - Nothing
 */
declare function DrawText(Text: string, X: number, Y: number, Color: string, BackColor?: string, canvas?: CanvasRenderingContext2D): void;
/**
 * Draws a button component
 * @param {number} Left - Position of the component from the left of the canvas
 * @param {number} Top - Position of the component from the top of the canvas
 * @param {number} Width - Width of the component
 * @param {number} Height - Height of the component
 * @param {string} Label - Text to display in the button
 * @param {string} Color - Color of the component
 * @param {null | string} [Image] - URL of the image to draw inside the button, if applicable
 * @param {null | string} [HoveringText] - Text of the tooltip, if applicable
 * @param {boolean} [Disabled] - Disables the hovering options if set to true
 * @param {null | Rect} [tooltipPosition] - The position of the tooltip
 * @returns {void} - Nothing
 */
declare function DrawButton(Left: number, Top: number, Width: number, Height: number, Label: string, Color: string, Image?: null | string, HoveringText?: null | string, Disabled?: boolean, tooltipPosition?: null | Rect): void;
/**
 * Draws a checkbox component
 * @param {number} Left - Position of the component from the left of the canvas
 * @param {number} Top - Position of the component from the top of the canvas
 * @param {number} Width - Width of the component
 * @param {number} Height - Height of the component
 * @param {string} Text - Label associated with the checkbox
 * @param {boolean} IsChecked - Whether or not the checkbox is checked
 * @param {boolean} [Disabled] - Disables the hovering options if set to true
 * @param {string} [TextColor] - Color of the text
 * @param {string} [CheckImage] - The checkbox icon to use
 * @returns {void} - Nothing
 */
declare function DrawCheckbox(Left: number, Top: number, Width: number, Height: number, Text: string, IsChecked: boolean, Disabled?: boolean, TextColor?: string, CheckImage?: string): void;
/**
 * Draw a back & next button component
 * @param {number} Left - Position of the component from the left of the canvas
 * @param {number} Top - Position of the component from the top of the canvas
 * @param {number} Width - Width of the component
 * @param {number} Height - Height of the component
 * @param {string} Label - Text inside the component
 * @param {string} Color - Color of the component
 * @param {null | string} [Image] - Image URL to draw in the component
 * @param {null | (() => string)} [BackText] - Text for the back button tooltip
 * @param {null | (() => string)} [NextText] - Text for the next button tooltip
 * @param {boolean} [Disabled] - Disables the hovering options if set to true
 * @param {null | number} [ArrowWidth] - How much of the button the previous/next sections cover. By default, half each.
 * @param {null | Rect} [tooltipPosition] - The position of the tooltip
 * @returns {void} - Nothing
 */
declare function DrawBackNextButton(Left: number, Top: number, Width: number, Height: number, Label: string, Color: string, Image?: null | string, BackText?: null | (() => string), NextText?: null | (() => string), Disabled?: boolean, ArrowWidth?: null | number, tooltipPosition?: null | Rect): void;
/**
 * Draw the hovering text tooltip
 * @param {number} Left - Position of the tooltip from the left of the canvas
 * @param {number} Top - Position of the tooltip from the top of the canvas
 * @param {number} Width - Width of the tooltip
 * @param {number} Height - Height of the tooltip
 * @param {string} HoveringText - Text to display in the tooltip
 * @returns {void} - Nothing
 */
declare function DrawButtonHover(Left: number, Top: number, Width: number, Height: number, HoveringText: string): void;
/**
 * Draws a basic empty rectangle with a colored outline
 * @param {number} Left - Position of the rectangle from the left of the canvas
 * @param {number} Top - Position of the rectangle from the top of the canvas
 * @param {number} Width - Width of the rectangle
 * @param {number} Height - Height of the rectangle
 * @param {string} Color - Color of the rectangle outline
 * @param {number} [Thickness] - Thickness of the rectangle line
 * @param {CanvasRenderingContext2D} [canvas] - Canvas to draw onto. Defaults to `MainCanvas`
 * @returns {void} - Nothing
 */
declare function DrawEmptyRect(Left: number, Top: number, Width: number, Height: number, Color: string, Thickness?: number, canvas?: CanvasRenderingContext2D): void;
/**
 * Draws a basic rectangle filled with a given color
 * @param {number} Left - Position of the rectangle from the left of the canvas
 * @param {number} Top - Position of the rectangle from the top of the canvas
 * @param {number} Width - Width of the rectangle
 * @param {number} Height - Height of the rectangle
 * @param {string} Color - Color of the rectangle
 * @param {CanvasRenderingContext2D} [canvas] - Canvas to draw onto. Defaults to `MainCanvas`
 * @returns {void} - Nothing
 */
declare function DrawRect(Left: number, Top: number, Width: number, Height: number, Color: string, canvas?: CanvasRenderingContext2D): void;
/**
 * Draws a basic circle
 * @param {number} CenterX - Position of the center of the circle on the X axis
 * @param {number} CenterY - Position of the center of the circle on the Y axis
 * @param {number} Radius - Radius of the circle to draw
 * @param {number} LineWidth - Width of the line
 * @param {string} LineColor - Color of the circle's line
 * @param {string} [FillColor] - Color of the space inside the circle
 * @param {CanvasRenderingContext2D} [Canvas] - The canvas element to draw onto, defaults to MainCanvas
 * @returns {void} - Nothing
 */
declare function DrawCircle(CenterX: number, CenterY: number, Radius: number, LineWidth: number, LineColor: string, FillColor?: string, Canvas?: CanvasRenderingContext2D): void;
/**
 * Draws a progress bar with color
 * @param {number} x - Position of the bar on the X axis
 * @param {number} y - Position of the bar on the Y axis
 * @param {number} w - Width of the bar
 * @param {number} h - Height of the bar
 * @param {number} value - Current progress to display on the bar
 * @param {string} [foreground] - Color of the first part of the bar
 * @param {string} [background] - Color of the bar background
 * @returns {void} - Nothing
 */
declare function DrawProgressBar(x: number, y: number, w: number, h: number, value: number, foreground?: string, background?: string): void;
/**
 * Draws two lines, from one point to a second point then to a third point
 * @param {number} x0 - X co-ordinate of starting point
 * @param {number} y0 - Y co-ordinate of starting point
 * @param {number} x1 - X co-ordinate of mid point
 * @param {number} y1 - Y co-ordinate of mid point
 * @param {number} x2 - X co-ordinate of end point
 * @param {number} y2 - Y co-ordinate of end point
 * @param {number} lineWidth - The width of the lines
 * @param {string} color - The color of the lines
 * @returns {void} - Nothing
 */
declare function DrawLineCorner(x0: number, y0: number, x1: number, y1: number, x2: number, y2: number, lineWidth?: number, color?: string): void;
/**
 * Draws a curved line from one point to another, bent towards a control point
 * @param {number} x0 - X co-ordinate of starting point
 * @param {number} y0 - Y co-ordinate of starting point
 * @param {number} cx - X co-ordinate of the control point
 * @param {number} cy - Y co-ordinate of the control point
 * @param {number} x1 - X co-ordinate of end point
 * @param {number} y1 - Y co-ordinate of end point
 * @param {number} lineWidth - The width of the line
 * @param {string} color - The color of the line
 * @returns {void} - Nothing
 */
declare function DrawQuadraticCurve(x0: number, y0: number, cx: number, cy: number, x1: number, y1: number, lineWidth?: number, color?: string): void;
/**
 * Gets a character's custom background from the assets it wears
 *
 * @param {Character} C - The character to get the background for
 * @returns {string | undefined} either `undefined` for no custom background, `""` for black, or
 * the filename to a background in the Backgrounds directory
 */
declare function DrawGetCustomBackground(C: Character): string | undefined;
/**
 * Draws a background image onto the MainCanvas, applying zoom and visual effects
 * @param {string} URL The background image to use
 * @param {Rect} bounds The location to draw the background in
 * @param {object} [opts] The background drawing options
 * @param {boolean} [opts.inverted] Whether the background should be flipped upside-down
 * @param {number} [opts.blur] How blurry the background is
 * @param {number} [opts.darken] How darkened the background is (1 is bright, 0 is pitch black)
 * @param {readonly RGBAColor[]} [opts.tints] Tints to apply to the background
 * @param {DrawingResizeMode} [opts.sizeMode] The method of resizing the background
 */
declare function DrawRoomBackground(URL: string, bounds: Rect, opts?: {
    inverted?: boolean;
    blur?: number;
    darken?: number;
    tints?: readonly RGBAColor[];
    sizeMode?: DrawingResizeMode;
}): void;
/**
 * Perform a global screen flash effect when a blindfold gets removed
 * @param {number} intensity - The player's blind level before the removal
 * TODO: that should be merged with DrawScreenFlash somehow
 */
declare function DrawBlindFlash(intensity: number): void;
declare var DrawScreenFlashTime: number;
/** @type {null | string} */
declare var DrawScreenFlashColor: null | string;
declare var DrawScreenFlashStrength: number;
/**
 * Perform a global screen flash effect
 * @param {string} Color - The color to use
 * @param {number} Duration - How long should the flash effect be applied, in ms
 * @param {number} Intensity - How important is the effect visually
 */
declare function DrawFlashScreen(Color: string, Duration: number, Intensity: number): void;
/**
 * Gets the alpha of a screen flash. append to a color like "#111111" + DrawGetScreenFlash(FlashTime)
 * @param {number} FlashTime - Time remaining as part of the screen flash
 * @returns {string} - alpha of screen flash
 */
declare function DrawGetScreenFlashAlpha(FlashTime: number): string;
/**
 * Gets how dark the screen should be.
 *
 * The darkness factor varies with blindness level. Some screens also have
 * a natural darkening effect on them.
 *
 * @returns {number} 1 is bright, 0 is pitch black
 */
declare function DrawGetDarkFactor(): number;
/**
 * Display the loading screen shown while {@link CommonSetScreen} is loading.
 * @returns {HTMLDivElement} - The loading screen element
 */
declare function DrawLoadingScreen(): HTMLDivElement;
/**
 * Returns the background URL
 * @param {boolean} skipVFX
 * @returns {undefined | string}
 */
declare function DrawGetBackgroundURL(skipVFX: boolean): undefined | string;
/** Namespace for managing the skipping of VFX drawing */
declare var DrawSkipVFX: {
    /**
     * The list of registered callbacks; see {@link DrawSkipVFX.evaluate}.
     * @readonly
     * @private
     * @type {ScreenCheckCallback[]}
     */
    _list: ScreenCheckCallback[];
    /**
     * Register either a function or a module and/or screen name for which VFX drawing must be skipped
     * @param {(PartialScreenSpecifier | ScreenCheckCallback)[]} args The to-be registered functions/screen-/module names
     */
    register: (...args: (PartialScreenSpecifier | ScreenCheckCallback)[]) => void;
    /**
     * Evaluate whether VFX drawing must be skipped for the passed module and screen
     * @param {ModuleType} module The module
     * @param {ScreenName} screen The screen within the module
     * @returns {boolean} Whether VFX drawing must be skipped
     */
    evaluate: (module: ModuleType, screen: ScreenName) => boolean;
};
/**
 * Constantly looping draw process. Draws beeps, handles the screen size, handles the current blindfold state and draws the current screen.
 * @param {number} time - The current time for frame
 * @returns {void} - Nothing
 */
declare function DrawProcess(time: number): void;
/**
 * Returns whether a chat room data custom background will be shown
 * @returns {boolean}
 */
declare function DrawShowChatRoomCustomBackground(): boolean;
/**
 * Handles drawing the screen flash effects
 * @returns {void}
 */
declare function DrawProcessScreenFlash(): void;
/**
 * Draws every element that is considered a "hover" element such has button tooltips.
 * @returns {void} - Nothing
 */
declare function DrawProcessHoverElements(): void;
/**
 *
 * @param {Item | DialogInventoryItem} itemOrDialogItem
 * @param {Character} char - The character using the item (used to calculate dynamic item descriptions/previews)
 * @param {number} X
 * @param {number} Y
 * @param {PreviewDrawOptions} [options]
 */
declare function DrawItemPreview(itemOrDialogItem: Item | DialogInventoryItem, char: Character, X: number, Y: number, options?: PreviewDrawOptions): void;
/**
 * Draws an asset's preview box
 * @param {number} X - Position of the preview box on the X axis
 * @param {number} Y - Position of the preview box on the Y axis
 * @param {Asset} A - The asset to draw the preview for
 * @param {PreviewDrawOptions} [Options] - Additional optional drawing options
 * @returns {void} - Nothing
 */
declare function DrawAssetPreview(X: number, Y: number, A: Asset, Options?: PreviewDrawOptions): void;
/** The default width of item previews */
declare const DrawAssetPreviewDefaultWidth = 225;
/** The default height of item previews */
declare const DrawAssetPreviewDefaultHeight = 275;
/**
 * Draws an item preview box for the provided image path
 * @param {number} X - Position of the preview box on the X axis
 * @param {number} Y - Position of the preview box on the Y axis
 * @param {string} Path - The path of the image to draw
 * @param {string} Description - The preview box description
 * @param {PreviewDrawOptions} [Options] - Additional optional drawing options
 * @returns {void} - Nothing
 */
declare function DrawPreviewBox(X: number, Y: number, Path: string, Description: string, Options?: PreviewDrawOptions): void;
/**
 * Draws a list of small icons over a preview box
 * @param {readonly InventoryIcon[]} icons - An array of icon names
 * @param {number} X - The X co-ordinate to start drawing from
 * @param {number} Y - The Y co-ordinate to start drawing from
 * @returns {void} - Nothing
 */
declare function DrawPreviewIcons(icons: readonly InventoryIcon[], X: number, Y: number): void;
/**
 * Draws an item preview box using the provided canvas
 * @param {number} X - Position of the preview box on the X axis
 * @param {number} Y - Position of the preview box on the Y axis
 * @param {HTMLCanvasElement} Canvas - The canvas element containing the image to draw
 * @param {string} Description - The preview box description
 * @param {PreviewDrawOptions} Options - Additional optional drawing options
 * @returns {void} - Nothing
 */
declare function DrawCanvasPreview(X: number, Y: number, Canvas: HTMLCanvasElement, Description: string, Options: PreviewDrawOptions): void;
/**
 * Returns a rectangular subsection of a canvas
 * @param {null | HTMLCanvasElement} Canvas - The source canvas to take a section of
 * @param {number} Left - The starting X co-ordinate of the section
 * @param {number} Top - The starting Y co-ordinate of the section
 * @param {number} Width - The width of the section to take
 * @param {number} Height - The height of the section to take
 * @returns {HTMLCanvasElement} - The new canvas containing the section
 */
declare function DrawCanvasSegment(Canvas: null | HTMLCanvasElement, Left: number, Top: number, Width: number, Height: number): HTMLCanvasElement;
/**
 * Returns a rectangular subsection of the character image
 * @param {Character} C - The character to copy part of
 * @param {number} Left - The starting X co-ordinate of the section
 * @param {number} Top - The starting Y co-ordinate of the section
 * @param {number} Width - The width of the section to take
 * @param {number} Height - The height of the section to take
 * @returns {HTMLCanvasElement} - The new canvas containing the section
 */
declare function DrawCharacterSegment(C: Character, Left: number, Top: number, Width: number, Height: number): HTMLCanvasElement;
/**
 * Draws a source canvas or image onto a canvas, with a shear transformation (such that the width of the top and
 * bottom are different). If the `topToBottomRatio` is greater than 1, then the bottom edge of the image will be
 * smaller in the original image. If it's less than 1, then the top edge will be smaller than in the original (like the
 * Star Wars title text transform).
 *
 * @param {Exclude<DrawSource, string>} image - The source image
 * @param {HTMLCanvasElement} targetCanvas - The target canvas to draw the transformed image onto
 * @param {number} topToBottomRatio - The ratio between the desired length of the top edge and the bottom edge of the
 * final image.
 * @param {number} [x] - The x-position on the target canvas that the final image should be drawn at
 * @param {number} [y] - The y-position on the target canvas that the final image should be drawn at
 */
declare function DrawImageTrapezify(image: Exclude<DrawSource, string>, targetCanvas: HTMLCanvasElement, topToBottomRatio: number, x?: number, y?: number): void;
/**
 * Make a new rect from a 4-tuple
 * @param {number} x
 * @param {number} y
 * @param {number} w
 * @param {number} h
 * @returns {Rect}
 */
declare function RectMakeRect(x: number, y: number, w: number, h: number): Rect;
/**
 * Convert a rect into a 4-tuple
 * @param {Rect} rect
 * @returns {RectTuple}
 */
declare function RectGetFrame(rect: Rect): RectTuple;
/**
 * Get the rect's origin point
 * @param {Rect | RectTuple} rect
 * @returns {[x: number, y: number]}
 */
declare function RectGetOrigin(rect: Rect | RectTuple): [x: number, y: number];
/**
 * Offsets a rect by the given amount
 * @param {Rect} rect
 * @param {number} dX
 * @param {number} dY
 * @returns {Rect}
 */
declare function RectOffset(rect: Rect, dX: number, dY: number): Rect;
/**
 * Scale a rect in one direction
 * @param {Rect} rect
 * @param {number} wScale
 * @param {number} hScale
 * @returns {Rect}
 */
declare function RectScale(rect: Rect, wScale: number, hScale: number): Rect;
/**
 * Whether two rects overlap, touching edges don't count
 * @param {Readonly<RectTuple>} a
 * @param {Readonly<RectTuple>} b
 * @returns {boolean}
 */
declare function RectOverlapsWithRect(a: Readonly<RectTuple>, b: Readonly<RectTuple>): boolean;
/**
 * Transform a rectangle to fit partially or wholly inside another. E.g. an image onto a background canvas
 * @param {Rect} sourceRect Source rectangle, to be resized and/or trimmed
 * @param {Rect} destRect Destination rectangle, the available space to contain the result
 * @param {DrawingResizeMode} sizeMode - How to transform sourceRect - whether to keep original aspect ratio and allow/prevent overflow
 * @returns {[RectTuple, RectTuple]} The subsection of the sourceRect to take and the rectangle to map it to
 */
declare const RectFitIntoRect: MemoizedFunction<(sourceRect: Rect, destRect: Rect, sizeMode: DrawingResizeMode) => [sourceRectTuple: RectTuple, destRectTuple: RectTuple]>;
