//#region Common

declare namespace SocketIO {
	type Socket = import("socket.io-client").Socket<ServerToClientEvents, ClientToServerEvents>
}

declare function io(serv: string): SocketIO.Socket;

type ClientEvent = import("@socket.io/component-emitter").EventNames<ClientToServerEvents>;
type ClientEventParams<Ev extends ClientEvent> = import("@socket.io/component-emitter").EventParams<ClientToServerEvents, Ev>;
type _SendRateLimitQueueItem<T extends ClientEvent> = T extends ClientEvent ? { Message: T, args: ClientEventParams<T>} : never;
type SendRateLimitQueueItem = _SendRateLimitQueueItem<ClientEvent>;
interface String {
	replaceAt(index: number, character: string): string;
}

type MemoizedFunction<T extends AnyFunction> = T & {
	/** Clears the cache of the memoized function */
	clearCache(): void;
};

/** All (non-undefined) JS scalar-esque types */
type ScalarType = null | string | boolean | number;

/**
 * This is a typealias for Promise that indicates to eslint that that kind of promise
 * can skip needing a .catch/never throws or does so in so scuh extraordinary conditions
 * that it can be bubbled up.
 *
 * A good example of that is {@link CommonSetScreen}, where it'll only fail if the screen
 * configuration is missing callbacks, meaning something's severely wrong with the browser's
 * loading. The one "runtime" case for it (the loading of the screen's text translation),
 * is actually silenced there, so it won't bubble up.
 *
 * This allows skipping all the places that call CommonSetScreen from having to handle a `.catch`.
 */
type SafePromise<T> = Promise<T>;

/**
 * A successful {@link Result}. `value` is available and `error` is null.
 */
type OkResult<T, E extends Error = Error> = Result<T, E> & { value: T, error: null };

/**
 * A failed {@link Result}. `error` is available and `value` is null.
 */
type ErrResult<T, E extends Error = Error> = Result<T, E> & { value: null, error: E };

/**
 * A {@link Result} that has either succeeded or failed.
 *
 * `ok()` and `err()` narrow `value` and `error` from either outcome.
 */
type ResultOf<T, E extends Error = Error> = OkResult<T, E> | ErrResult<T, E>;

// GL shim

/**
 * Something GLDrawImage/DrawImage can draw: either the URL of an image that goes
 * through the ImageCache, or an already available image source that gets
 * uploaded on the spot.
 */
type DrawSource = string | HTMLImageElement | HTMLCanvasElement | ImageBitmap;

interface GLDrawImageData {
	width: number,
	height: number,
	texture: WebGLTexture,
}

interface WebGL2RenderingContext {
	program?: WebGLProgram;
	programFull?: WebGLProgram;
	programHalf?: WebGLProgram;
	programTexMask?: WebGLProgram;
	programPreMultiplyAlpha?: WebGLProgram;
	maskCache?: Map<string, WebGLTexture>;
}

interface WebGLProgram {
	u_alpha: WebGLUniformLocation | null;
	u_color: WebGLUniformLocation | null;
	a_position: number;
	a_texcoord: number;
	u_matrix: WebGLUniformLocation | null;
	u_texture: WebGLUniformLocation | null;
	u_alpha_texture: WebGLUniformLocation | null;
	u_mask_texture: WebGLUniformLocation | null;
	position_buffer: WebGLBuffer | null;
	texcoord_buffer: WebGLBuffer | null;
}

interface HTMLCanvasElement {
	GL?: WebGL2RenderingContext;
}

interface HTMLImageElement {
	errorcount?: number;
}

interface HTMLElement {
	setAttribute(qualifiedName: string, value: any): void;
	removeAttribute(qualifiedName: string): void;
}

// Workaround for https://github.com/microsoft/TypeScript/issues/283
interface Node {
	cloneNode(deep?: boolean): this;
}

interface RGBColor {
	r: number;
	g: number;
	b: number;
}

interface RGBAColor extends RGBColor {
	a: number;
}

/**
 * A singleton for explicitly signifying to {@link ElementCreate} that it should have no parent element.
 *
 * Can be used for overriding any function that would otherwise default to {@link document.body} when a nullish value is provided as parent.
 */
type ElementNoParent = 0;

/**
 * A {@link HTMLElementTagNameMap} subtype with all non-scalar properties removed from the HTML elements
 *
 * Serves as an approximation (and superset) of all element-specific attributes
 */
type HTMLElementScalarTagNameMap = {
	[k1 in keyof HTMLElementTagNameMap]: {
		[k2 in keyof HTMLElementTagNameMap[k1] as Required<HTMLElementTagNameMap[k1][k2]> extends (boolean | number | string | null) ? k2 : never]:
			HTMLElementTagNameMap[k1][k2]
	}
};

// Turn `HTMLOptions<"foo" | "bar">` into `HTMLOptions<"foo"> | HTMLOptions<"bar">`
/** A union of {@link HTMLOptions} types for all valid HTML element tags */
type HTMLOptionsUnion = { [k in keyof HTMLElementTagNameMap]: HTMLOptions<k> }[keyof HTMLElementTagNameMap];

type HTMLOptions<T extends keyof HTMLElementTagNameMap> = {
	/** The elements HTML tag */
	tag: T,
	/**
	 * Scalar-valued attributes that will be set on the HTML element.
	 *
	 * Note that booleans are interpreted as [boolean attributes](https://developer.mozilla.org/en-US/docs/Glossary/Boolean/HTML).
	 */
	attributes?: Partial<Record<string, null | number | boolean | string>>
	/**
	 * Data attributes that will be set on the HTML element (see {@link HTMLElement.dataset}).
	 *
	 * Note that booleans are interpreted as [boolean attributes](https://developer.mozilla.org/en-US/docs/Glossary/Boolean/HTML).
	 */
	dataAttributes?: Partial<Record<string, number | string | boolean>>;
	/** CSS style declarations that will be set on the HTML element (see {@link HTMLElement.style}). */
	style?: Record<string, string | undefined>;
	/** Event listeners that will be attached to the HTML element (see {@link HTMLElement.addEventListener}). */
	eventListeners?: { [k in keyof HTMLElementEventMap]?: (this: HTMLElementTagNameMap[T], event: HTMLElementEventMap[k]) => any };
	/** The elements parent (if any) to which it will be attached (see {@link HTMLElement.parentElement}). */
	parent?: null | ElementNoParent | Node;
	/** A list of CSS classes to-be assigned to the element (see {@link HTMLElement.classList}). */
	classList?: readonly (null | undefined | string)[];
	/** Any to-be added child elements. */
	children?: readonly (null | undefined | string | Node | HTMLOptionsUnion)[];
	/**
	 * The {@link HTMLElement.innerHTML} of the element; will be assigned before appending children.
	 *
	 * WARNING: `innerHTML` setting is prone to XSS attacks and is generally ill advised.
	 * @deprecated
	 */
	innerHTML?: string;
	/**
	 * Whether to issue a warning when assigning {@link innerHTML}.
	 *
	 * WARNING: `innerHTML` setting is prone to XSS attacks and is generally ill advised.
	 * @default
	 * true
	 */
	warnInnerHTML?: boolean;
};

interface HTMLElementEventMap {
	/** Custom event fired by {@link ElementButton.Create} buttons whenever a click-event encounters `aria-disabled: "true"`. */
	bcClickDisabled: PointerEvent;
	/** Custom event fired by {@link ElementButton.Create} buttons whenever a touch is hold for 300 ms. */
	bcTouchHold: PointerEvent;
}

interface HTMLElementTagNameMap {
	"bc-tint-input": HTMLColorTintElement;
}

interface HTMLColorTintElement {
	addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLColorTintElement, ev: HTMLElementEventMap[K]) => any, options?: boolean | AddEventListenerOptions): void;
	addEventListener(type: string, listener: EventListenerOrEventListenerObject, options?: boolean | AddEventListenerOptions): void;
}

declare namespace ElementButton {
	/** An input type for representing one or more text nodes and/or **non-interactive** DOM elements (_e.g._ `<i>` or `<code>`) */
	type StaticNode = null | string | Node | HTMLOptions<any> | readonly (null | undefined | string | Node | HTMLOptions<any>)[];

	/** Input options for creating custom button icons */
	interface CustomIcon {
		/** The {@link HTMLImageElement.src} of the icon */
		iconSrc: string,
		/** The internal ID of the icon */
		name: string,
		/** The tooltip component associated with the icon */
		tooltipText?: StaticNode,
	}

	/** Various options that can be passed along to {@link ElementButton.Create} */
	interface Options {
		/** Optional tooltip content. If not supplied then one should manually prepend it to the tooltip later */
		tooltip?: StaticNode;
		/** The position of the tooltip w.r.t. the button */
		tooltipPosition?: "left" | "right" | "top" | "bottom";
		/**
		 * The aria accessibility role of the the tooltip; defaults to `description` if a {@link ElementButton.Options.label} is present and `label` otherwise:
		 * - `label` ([`aria-labelledby`](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Attributes/aria-labelledby)): A compact, 1-line summary of the button
		 * - `description` ([`aria-describedby`](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Attributes/aria-describedby)): A longer, potentially multi-line, button description
		 * - `none`: Nothing
		 */
		tooltipRole?: "label" | "description" | "none";
		/** A button label */
		label?: StaticNode;
		/** The position of the button label */
		labelPosition?: "top" | "center" | "bottom" | "left" | "right";
		/** A background image for the button */
		image?: string;
		/**
		 * Overlay a color on top of the button image.
		 * Defaults to [`background-blend-mode: multiply`](https://developer.mozilla.org/en-US/docs/Web/CSS/background-blend-mode) for overlaying the color.
		 */
		imageColor?: string;
		/**
		 * Button icons to-be displayed in the top-left corner of the button.
		 *
		 * Alternatively, one can directly pass the icon's {@link HTMLImageElement.src} and its tooltip component.
		 */
		icons?: readonly (null | undefined | InventoryIcon | CustomIcon)[];
		/** The role of the button. All accepted values are currently special-cased in order to set role-specific event listeners and/or attributes. */
		role?: "radio" | "combobox" | "checkbox" | "menuitemradio" | "menuitemcheckbox" | "spinbutton" | "menuitem" | "switch" | "none";
		/** Whether to limit the default styling of the button's border and background */
		noStyling?: boolean;
		/** Whether the button should be disabled or not */
		disabled?: boolean;
		/** A click event listener to-be fired when a button is disabled via `aria-disabled: "true"`. */
		clickDisabled?: (this: HTMLButtonElement, event: PointerEvent) => any;
		/**
		 * Enabled buttons with a `checkbox` or `radio` role can normally not be clicked if the `aria-required: "true"` is set.
		 * Setting this option to `true` disables that behavior, clicking an already enabled button thus firing its click events once again rather than aborting.
		 */
		allowRequiredClick?: boolean;
		/** The {@link HTMLButtonElement.name} of the button */
		name?: string;
		/** The {@link HTMLButtonElement.tabIndex} of the button */
		tabindex?: number;
		/** The elements (or IDs thereof) controlled by the button; see the `aria-controls` attribute */
		ariaControls?: string | Element | readonly (string | Element)[];
		/** The {@link HTMLButtonElement.ariaChecked} of the button */
		ariaChecked?: boolean | "true" | "false" | "mixed" | "undefined";
		/** The {@link HTMLButtonElement.ariaExpanded} of the button */
		ariaExpanded?: boolean | "true" | "false" | "undefined";
		/** The {@link HTMLButtonElement.ariaHasPopup} of the button */
		ariaHasPopup?: boolean | "true" | "false" | "menu" | "listbox" | "tree" | "grid" | "dialog";
	}
}

declare namespace ElementCheckbox {

	/** Various options that can be passed along to {@link ElementCheckbox.Create} */
	interface Options {
		/** Whether the checkbox is checked by default or not */
		checked?: boolean;
		/** Whether the checkbox should be disabled or not */
		disabled?: boolean;
		/**
		 * The {@link HTMLInputElement.value}/{@link HTMLInputElement.valueAsNumber} associated with the checkbox when checked.
		 *
		 * Defaults to `"on"` if not specified.
		 */
		value?: string | number;
		/** Whether the checkbox should serve as a checkbox or radio button */
		type?: "checkbox" | "radio";
		/** If a `radio` {@link Options.type} is specified, this mandates that a radio _must_ be selected within its {@link Options.name}-defined group */
		required?: boolean;
		/**
		 * The name of the input.
		 *
		 * Particularly important when a `radio` {@link Options.type} is specified, as all radios with the same name define a group of options.
		 */
		name?: string;
	}

	interface LabelOptions extends Options {
		orientation?: "horizontal" | "vertical";
}
}

type Rect = { x: number, y: number, w: number, h: number };

/** A 4-tuple with X & Y coordinates, width and height */
type RectTuple = [X: number, Y: number, W: number, H: number];

/** A 4-tuple with X & Y coordinates and, optionally, width and height */
type PartialRectTuple = [X: number, Y: number, W?: number, H?: number];

type CommonSubstituteReplacer = (match: string, offset: number, replacement: string, string: string, groups?: Partial<Record<string, string>>) => string;
type CommonSubtituteSubstitution = [tag: string | RegExp, substitution: string, replacer?: CommonSubstituteReplacer];

interface CommonGenerateGridParameters {
	/** Starting X coordinate of the grid */
	x: number,
	/** Starting Y coordinate of the grid */
	y: number,
	/** Maximum width of the grid */
	width: number,
	/** Maximum height of the grid */
	height: number,
	/** Width of one grid item */
	itemWidth: number,
	/** Height of one grid item */
	itemHeight: number,
	/**
	 * Margin of one grid item in the X direction.
	 * Not giving a value will calculate a margin from the item's size and the grid size
	 */
	itemMarginX?: number;
	/**
	 * Margin of one grid item in the Y direction
	 * Not giving a value will calculate a margin from the item's size and the grid size
	 */
	itemMarginY?: number;
	/**
	 * The direction the items are layed out
	 * @default "horizontal"
	 */
	direction?: "horizontal" | "vertical";
	minMarginX?: number;
	minMarginY?: number;
}

type CommonGenerateGridCallback<T> = (item: T, x: number, y: number, width: number, height: number) => boolean;

/**
 * A debounced or throttled function whose pending invocation can be dropped.
 */
type CommonCancellableFn<Args extends readonly unknown[], Ret> = ((this: unknown, ...args: Args) => Ret) & { cancel: () => void };

/**
 * An object for holding arbitrary values with a mechanism to reset them to a default
 */
type VariableContainer<T1, T2> = T1 & T2 & {
	/** Default values that should be restored to the container upon calling {@link Reset} */
	readonly Defaults: Readonly<T1>,
	/** Restore the container to its default state */
	readonly Reset: () => void,
}

//#endregion

//#region Enums

type ChatRoomSpaceLabel = "MIXED" | "FEMALE_ONLY" | "MALE_ONLY" | "ASYLUM";
type ChatRoomVisibilityModeLabel = "PUBLIC" | "ADMIN_WHITELIST" | "ADMIN" | "UNLISTED";
type ChatRoomAccessModeLabel = "PUBLIC" | "ADMIN_WHITELIST" | "ADMIN";

type ChatRoomMenuButton =
	| "Camera"
	| "Cancel"
	| "CharacterView"
	| "Cut"
	| "CustomizationOn"
	| "CustomizationOff"
	| "Dress"
	| "Exit"
	| "GameOption"
	| "Icons"
	| "Kneel"
	| "MapView"
	| "NextCharacters"
	| "PreviousCharacters"
	| "Profile"
	| "RoomAdmin"
	| "ClearFocus"
;

type DialogMenuMode = (
	"activities"
	| "colorDefault"
	| "colorExpression"
	| "colorItem"
	| "crafted"
	| "dialog"
	| "extended"
	| "items"
	| "layering"
	| "locking"
	| "locked"
	| "permissions"
	| "struggle"
	| "tighten"
);

type DialogMenuButtonType = "Activity" |
	"ColorCancel" | "ColorChange" | "ColorDefault" | "ColorPickDisabled" | "ColorSelect" |
	"Crafting" |
	"NormalMode" | "PermissionMode" |
	"Dismount" | "Escape" | "Remove" |
	"Exit" |
	"GGTSControl" |
	"InspectLock" | "InspectLockDisabled" |
	"Layering" |
	"Lock" | "LockDisabled" | "LockMenu" |
	`PickLock${PickLockAvailability}` |
	"Remote" | "RemoteDisabled" | `RemoteDisabledFor${Exclude<VibratorRemoteAvailability, "Available" | "InvalidItem">}` |
	"Unlock" | "Use" | "UseDisabled" | "Struggle" | "TightenLoosen" | "FilterItems" | "FilterItemsExit"
	;

type AppearanceMenuButtonType = (
	"Wardrobe" | "WardrobeDisabled" | "Reset" | "WearRandom" | "Random" | "Copy"
	| "Paste" | "Naked" | "Accept" | "Cancel" | "Character" | "Next" | "Prev" | "Swap"
	| "Use" | "UseDisabled" | "PermissionMode" | "ColorChange" | "ColorChangeDisabled"
	| "ColorChangeMulti" | "ColorChangeMultiDisabled" | "Search" | "Remove"
);

declare namespace ElementDOMScreen {
	/** Options for customizing the {@link ElementDOMScreen.GetTemplate} output */
	interface TemplateOptions {
		/** The parent element of the to-be returned screen (if any) */
		parent?: Node;
		/** Buttons for in the header's menubar (see `.screen-header [role="menubar"]`) */
		menubarButtons?: readonly HTMLElement[];
		/** Content for within the main section (see `.screen-main`) */
		mainContent?: readonly (Node | string | HTMLOptionsUnion)[];
		/** Whether an extra `aside.screen-aside-l` section should be added to the left of `.screen-main` */
		leftContent?: readonly (Node | string | HTMLOptionsUnion)[];
		/** Whether an extra `aside.screen-aside-r` section should be added to the right of `.screen-main` */
		rightContent?: readonly (Node | string | HTMLOptionsUnion)[];
		/** Text content for within the heading (see `.screen-hgroup h1`) */
		header?: string | Node | readonly (Node | string)[];
		/**
		 * Which section should be marked as `<main>` (if any).
		 * Defaults to `center` if unspecified.
		 */
		mainSection?: "left" | "center" | "right" | "none";
		/**
		 * Whether to content of the DOM screen root is embedded within a [shadow root](https://developer.mozilla.org/en-US/docs/Web/API/Web_components/Using_shadow_DOM) or not,
		 * storing the DOM tree in an isolated namespace with its own set of element IDs and CSS style sheets
		 */
		asShadow?: boolean;
		/** Additional CSS files to load when the `asShadow` option is specified */
		cssFiles?: readonly string[];
		/** Whether heading group should be embedded within the header or not, with the alternative placing them below each other */
		hgroupInHeader?: boolean;
	}
}

declare namespace DialogMenu {
	/** Customization options for {@link DialogMenu.Reload} */
	interface ReloadOptions {
		/** Whether to hard reset and reconstruct the button grid, rather than just re-evaluating the existing button's states via a soft reset. */
		reset?: boolean;
		/** The to-be assigned custom status message */
		status?: string | null;
		/** Display the {@link ReloadOptions.status} message on a timer; units are in ms */
		statusTimer?: number;
		/**
		 * Reset the position of the scroll bar to the checked button, or, if unavailable, the top of the button grid.
		 *
		 * Defaults to `true` if {@link ReloadOptions.reset} is specified.
		 */
		resetScrollbar?: boolean;
		/**
		 * Whether to regenerate the subscreen's underlying item or activity list (see {@link DialogBuildActivities} and {@link DialogInventoryBuild}).
		 *
		 * Defaults to `true` if {@link ReloadOptions.reset} is specified.
		 */
		resetDialogItems?: boolean;
	}

	/** Internal {@link DialogMenu.Reload} parameters for dialog subscreens without a focus group */
	interface ReloadParam<T extends InitProperties> {
		root: HTMLElement;
		newProperties: T;
		oldProperties: T;
		textCache: TextCache;
	}

	/**
	 * All valid init properties that a {@link DialogMenu} subclass may choose to implement.
	 *
	 * Init properties represent a set of {@link DialogMenu.Init}-initialized properties which are exclusively active during the matching screen's lifetime.
	 */
	interface InitProperties {
		C: Character;
		focusGroup?: AssetGroup;
	}

	/** An object representing the validation output of a menubar button, determining whether it should be clickable or not */
	interface MenuButtonValidateData {
		/**
		 * The button's validation state:
		 * - `null`: Validation successful
		 * - `"hide"`: Validation failure; hide the button
		 * - `"disabled"`: Validation failure; disable the button but do not hide it
		 */
		state: null | "hidden" | "disabled";
		/**
		 * An optional status message to-be returned if the validation fails.
		 */
		status?: null | string;
	}

	/**
	 * A custom validation function for determining whether the button should be enabled, disabled or hidden.
	 * @param button The button in question
	 * @param properties The {@link InitProperties} associated with the specific dialog menu
	 * @param equippedItem The equipped item in question (if any)
	 * @returns A nullish object if the validation passes or an object representing the validation state
	 */
	type MenuButtonValidator<T extends InitProperties> = (
		button: HTMLButtonElement,
		properties: T,
		equippedItem?: Item | null
	) => MenuButtonValidateData | null;

	interface MenuButtonData<T extends InitProperties> {
		/**
		 * @param button The button in question
		 * @param ev The mouse event associated with the button click
		 * @param properties The {@link InitProperties} associated with the specific dialog menu
		 * @param equippedItem The equipped item in question (if any)
		 */
		click: (button: HTMLButtonElement, ev: PointerEvent, properties: T, equippedItem?: Item | null) => any;
		/** An object mapping labels to custom validation functions for button clicks. */
		validate?: Record<string, MenuButtonValidator<T>>;
	}
}

type DialogSortOrder = | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;

type DialogStruggleActionType = "ActionUse" | "ActionSwap" | "ActionRemove" | "ActionUnlock" | "ActionUnlockAndRemove" | "ActionStruggle" | "ActionEscape" | "ActionDismount";

type CharacterType = "player" | "online" | "npc" | "simple";

type CharacterPronouns = "SheHer" | "HeHim" | "TheyThem" | "ItIt";
type CharacterPronounType = "Possessive" | "Self" | "Subject" | "Object";

type VibratorIntensity = -1 | 0 | 1 | 2 | 3;

type VibratorModeState = "Default" | "Deny" | "Orgasm" | "Rest";

type VibratorMode = "Off" | "Low" | "Medium" | "High" | "Maximum" | "Random" | "Escalate" | "Tease" | "Deny" | "Edge";

type VibratorRemoteAvailability = "Available" | "NoRemote" | "NoRemoteOwnerRuleActive" | "NoLoversRemote" | "RemotesBlocked" | "CannotInteract" | "NoAccess" | "InvalidItem";

type PickLockAvailability = "" | "Disabled" | "PermissionsDisabled" | "InaccessibleDisabled" | "NoPicksDisabled";

type ItemVulvaFuturisticVibratorAccessMode = "" | "ProhibitSelf" | "LockMember";

type ItemVulvaChastityCageExcitementLevel = "Excited" | "Aroused" | "Horny";

type ItemVulvaChastityCageArousalPunishmentType = "Warning" | "Shrink" | "";

type SpeechTransformName = "gagGarble" | "stutter" | "babyTalk" | "deafen";

/** The {@link EffectName} values for all gag-related effects. */
type GagEffectName = (
	"GagVeryLight"
	| "GagEasy"
	| "GagLight"
	| "GagNormal"
	| "GagMedium"
	| "GagHeavy"
	| "GagVeryHeavy"
	| "GagTotal"

	// Those are only supposed to be "transient", as in, they appear because of stacked gags
	| "GagTotal2"
	| "GagTotal3"
	| "GagTotal4"
);

/** The {@link EffectName} values for all blindness-related effects. */
type BlindEffectName = "BlindLight" | "BlindNormal" | "BlindHeavy" | "BlindTotal";

/** The {@link EffectName} values for all blurring-related effects. */
type BlurEffectName = "BlurLight" | "BlurNormal" | "BlurHeavy" | "BlurTotal";

/** The {@link EffectName} values for all deafness-related effects. */
type DeafEffectName = "DeafLight" | "DeafNormal" | "DeafHeavy" | "DeafTotal";

/** All known effects */
type EffectName =
	GagEffectName | BlindEffectName | BlurEffectName | DeafEffectName |
	"Freeze" | "BlockWardrobe" | "Block" | "Mounted" |
	"CuffedFeet" | "CuffedLegs" | "CuffedArms" | "IsChained" | "FixedHead" | "MergedFingers" |
	"Shackled" | "Tethered" | "MapImmobile" | "MapSwim" | "Enclose" | "OneWayEnclose" | "OnBed" | "Lifted" | "Suspended" |
	"Slow" | "FillVulva" | "VulvaShaft" | "IsPlugged" |
	"Egged" | "Vibrating" | "ForcedErection" |
	"Edged" | "DenialMode" | "RuinOrgasms" |
	"Remote" | "UseRemote" | "BlockRemotes" |
	"Lock" | "NotSelfPickable" |
	"Chaste" | "BreastChaste" | "ButtChaste" |
	"Leash" | "IsLeashed" | "CrotchRope" |
	"ReceiveShock" | "TriggerShock" |
	"OpenPermission" | "OpenPermissionArm" | "OpenPermissionLeg" | "OpenPermissionChastity" |
	"BlockMouth" | "OpenMouth" |
	"VR" | "VRAvatars" | "KinkyDungeonParty" |
	"RegressedTalk" |
	"HideRestraints" |
	"UnlockMetalPadlock" | "UnlockOwnerPadlock" | "UnlockOwnerTimerPadlock" |
	"UnlockLoversPadlock" | "UnlockLoversTimerPadlock" |
	"UnlockFamilyPadlock" | "UnlockMistressPadlock" | "UnlockMistressTimerPadlock" |
	"UnlockPandoraPadlock" | "UnlockMetalCuffs" | "UnlockEscortAnkleCuffs" | "UnlockPortalPanties" |
	"ProtrudingMouth" | "Wiggling" | "CanEdge"
	;

interface ExpressionNameMap {
	Eyebrows: null | "Raised" | "Lowered" | "OneRaised" | "Harsh" | "Angry" | "Soft",
	Eyes: (
		null | "Closed" | "Dazed" | "Shy" | "Sad" | "Horny" | "Lewd" | "VeryLewd" |
		"Heart" | "HeartPink" | "LewdHeart" | "LewdHeartPink" | "Dizzy" | "Daydream" |
		"ShylyHappy" | "Angry" | "Surprised" | "Scared"
	),
	Eyes2: ExpressionNameMap["Eyes"],
	Mouth: (
		null | "Frown" | "Sad" | "Pained" | "Angry" | "HalfOpen" | "Open" | "Ahegao" | "Moan" |
		"TonguePinch" | "LipBite" | "Happy" | "Devious" | "Laughing" | "Grin" | "Smirk" | "Pout"
	),
	Pussy: null | "Hard",
	Blush: null | "Low" | "Medium" | "High" | "VeryHigh" | "Extreme" | "ShortBreath" | "Dread",
	Fluids: (
		null | "DroolLow" | "DroolMedium" | "DroolHigh" | "DroolSides" | "DroolMessy" | "DroolTearsLow" |
		"DroolTearsMedium" | "DroolTearsHigh" | "DroolTearsMessy" | "DroolTearsSides" |
		"TearsHigh" | "TearsMedium" | "TearsLow"
	),
	Emoticon: (
		null | "Afk" | "Whisper" | "Sleep" | "Hearts" | "Tear" | "Hearing" | "Confusion" | "Exclamation" |
		"Annoyed" | "Read" | "RaisedHand" | "Spectator" | "ThumbsDown" | "ThumbsUp" | "LoveRope" |
		"LoveGag" | "LoveLock" | "Wardrobe" | "Gaming" | "Coffee" | "Fork" | "Music" | "Car" | "Hanger" |
		"Call" | "Lightbulb" | "Warning" | "BrokenHeart" | "Drawing" | "Coding" | "TV" | "Bathing" |
		"Shopping" |"Brb" | "Work" | "SOS"
	),
}

type ExpressionGroupName = keyof ExpressionNameMap;
type ExpressionName = ExpressionNameMap[ExpressionGroupName];

type AssetGroupItemName =
	'ItemAddon' | 'ItemArms' | 'ItemBoots' | 'ItemBreast' | 'ItemButt' |
	'ItemDevices' | 'ItemEars' | 'ItemFeet' | 'ItemHands' | 'ItemHead' |
	'ItemHood' | 'ItemLegs' | 'ItemMisc' | 'ItemMouth' | 'ItemMouth2' |
	'ItemMouth3' | 'ItemNeck' | 'ItemNeckAccessories' | 'ItemNeckRestraints' |
	'ItemNipples' | 'ItemNipplesPiercings' | 'ItemNose' | 'ItemPelvis' |
	'ItemTorso' | 'ItemTorso2'| 'ItemVulva' | 'ItemVulvaPiercings' |
	'ItemHandheld'
	;

type AssetGroupScriptName = 'ItemScript';

type AssetGroupBodyName =
	ExpressionGroupName | 'AnkletLeft' | 'AnkletRight' | 'ArmsLeft' | 'ArmsRight' |
	'BodyStyle' | 'BodyLower' | 'BodyUpper' | 'BodyMarkings' | 'Bra' | 'Bracelet' | 'Cloth' |
	'ClothAccessory' | 'ClothLower' | 'ClothOuter' | 'Corset' | 'Decals' | 'EyeShadow' | 'FacialHair' | 'Garters' | 'Glasses' | 'Gloves' |
	'HairAccessory1' | 'HairAccessory2' | 'HairAccessory3' | 'HairBack' |
	'HairFront' | 'HandAccessoryLeft' | 'HandAccessoryRight' | 'Hat' | 'Head' | 'Height' | 'Jewelry' | 'Mask' |
	'Necklace' | 'Nipples' | 'Panties' | 'Pronouns' |
	'Shoes' | 'Socks' | 'SocksLeft' | 'SocksRight' | 'Suit' | 'SuitLower' | 'TailStraps' | 'Wings' |
	'HandsLeft' | 'HandsRight' | 'FaceMarkings'
	;

type AssetGroupName = AssetGroupBodyName | AssetGroupItemName | AssetGroupScriptName;

interface AssetPoseMap {
	BodyHands: 'TapedHands',
	BodyUpper: 'BaseUpper' | 'BackBoxTie' | 'BackCuffs' | 'BackElbowTouch' | 'OverTheHead' | 'Yoked',
	BodyLower: 'BaseLower' | 'Kneel' | 'KneelingSpread' | 'LegsClosed' | 'Spread',
	BodyFull: 'Hogtied' | 'AllFours',
	BodyAddon: 'Suspension',
}

type AssetPoseCategory = keyof AssetPoseMap;
type AssetPoseName = AssetPoseMap[keyof AssetPoseMap];
type NullPoseType = null | ""; // XXX: we're not always consistent there

/**
 * A record mapping pose names to the actually to-be drawn poses.
 * Special values can be specified, via use of {@link PoseType}, for either hiding the asset or using pose-agnostic assets.
 */
type AssetPoseMapping = Partial<Record<AssetPoseName, AssetPoseName | PoseType>>;

type PoseType = "Hide" | PoseTypeDefault;
type PoseTypeDefault = "";

type PoseChangeStatus = 0 | 1 | 2 | 3;

type AssetLockType =
	"CombinationPadlock" | "ExclusivePadlock" | "HighSecurityPadlock" |
	"IntricatePadlock" | "LoversPadlock" | "LoversTimerPadlock" | "FamilyPadlock" |
	"MetalPadlock" | "MistressPadlock" | "MistressTimerPadlock" |
	"OwnerPadlock" | "OwnerTimerPadlock" | "PandoraPadlock" |
	"PasswordPadlock" | "PortalLinkPadlock" | "SafewordPadlock" | "TimerPadlock" |
	"TimerPasswordPadlock"
	;

type CraftingPropertyType = (
	"Normal" | "Large" | "Small" | "Thick" | "Thin" | "Secure" | "Loose" | "Decoy" |
	"Malleable" | "Rigid" | "Simple" | "Puzzling" | "Painful" | "Comfy" | "Strong" |
	"Flexible" | "Nimble" | "Arousing" | "Dull" | "Edging" | "Heavy" | "Light" |
	"Deaf" | "Audible"
);

type AssetGenericSize = "Small" | "Medium" | "Large";
type AssetAttribute =
	| "Skirt" | "SuitLower" | "UpperLarge"
	| "ShortHair" | "SmallEars" | "NoEars" | "NoseRing" | "HoodieFix"
	| "CanAttachMittens"
	| "IsChestHarness" | "IsHipHarness"
	| "PenisLayer" | "PussyLayer" | "GenitaliaCover" | "Pussy1" | "Pussy2" | "Pussy3"
	| "CagePlastic2" | "CageTechno" | "CageFlat"
	| "FuturisticRecolor" | "FuturisticRecolorDisplay" | "FuturisticLock"
	| "PortalLinkLockable" | `PortalLinkChastity${string}` | `PortalLinkActivity${ActivityName}` | `PortalLinkTarget${AssetGroupItemName}`
	| "Diaper" | `Diaper${AssetGenericSize}` | "IsNurseryOutfit" | "Pacifier"
	| "PetSuit" | "ArcadeGaming" | "HandheldItem"
	;

type PosePrerequisite = `Can${AssetPoseName}`;

type AssetPrerequisite =
	PosePrerequisite | "AccessBreast" | "AccessBreastSuitZip" | "AccessButt" | "AccessFullPenis" | "AccessMouth" | "AccessTorso" | "AccessVulva" | "AccessCrotch" |
	"BlockedMouth" | "ButtEmpty" | "CanBeCeilingTethered" | "CanCoverVulva" | "CanHaveErection" | "CanBeLimp" | "CanKneel" | "CannotBeSuited" | "CannotHaveWand" |
	"CanAttachMittens" |
	"ClitEmpty" | "Collared" | "CuffedArms" | "CuffedArmsOrEmpty" | "CuffedFeet" | "CuffedFeetOrEmpty" | "CuffedLegs" | "CuffedLegsOrEmpty" |
	"DisplayFrame" | "EyesEmpty" | "GagCorset" | "GagFlat" | "GagUnique" | "GasMask" | "HasBreasts" | "HasFlatChest" | "HasPenis" | "HasVagina" |
	"HoodEmpty" | "NakedFeet" | "NakedHands" | "NeedsChestHarness" | "NeedsHipHarness" | "NeedsNippleRings" |
	"NoChastityCage" | "NoErection" | "NoClothLower" | "NoItemArms" |
	"NoItemFeet" | "NoItemHands" | "NoItemLegs" | "NoMaidTray" | "NoOuterClothes" | "NotChained" | "NotChaste" | "NotKneeling" |
	"NotLifted" | "NotMasked" | "NotMounted" | "NotProtrudingFromMouth" | "NotSuspended" | "OnBed" |
	"RemotesAllowed" | "VulvaEmpty"
;

type AssetPrerequisiteCheck =
	| ""
	| `Cannot${AssetPoseName}`
	| "MustFreeArmsFirst"
	| "MustFreeFeetFirst"
	| "MustFreeHandsFirst"
	| "MustFreeLegsFirst"
	| "MustStandUpFirst"
	| "CannotBeUsedWhenMounted"
	| "RemoveSuspensionForItem"
	| "RemoveChastityFirst"
	| "RemoveChainForItem"
	| "MustCollaredFirst"
	| "CannotBeSuited"
	| "CannotHaveWand"
	| "MustBeOnBed"
	| "MustBeArmCuffedFirst"
	| "MustBeFeetCuffedFirst"
	| "RemoveClothesForItem"
	| "CannotBeUsedWhileServingDrinks"
	| "AddItemsToUse"
	| "MustHaveBreasts"
	| "MustHaveFlatChest"
	| "MustHaveVagina"
	| "MustHavePenis"
	| "CantHaveErection"
	| "CantBeLimp"
	| "MustRemoveChastityCage"
	| "MustNotHaveForcedErection"
	| "MustHaveFullPenisAccess"
	| "UnZipSuitForItem"
	| "CantCloseOnShaft"
	| "CannotBeUsedOverGag"
	| "CannotBeUsedOverMask"
	| "CannotBeUsedOverHood"
	| "MustBeUsedOverGag"
	| "MustFreeVulvaFirst"
	| "MustFreeClitFirst"
	| "MustFreeButtFirst"
	| "RemoveRestraintsFirst"
	| "RemoveFaceMaskFirst"
	| "OwnerBlockedRemotes"
	| "NeedsNippleRings"
	| "CantAttachMittens"
	| "NeedsChestHarness"
	| "NeedsHipHarness"
;

type CraftingStatusType = 0 | 1 | 2;

type ItemColorMode = "Default" | "ColorPicker";

type CharacterHook = "BeforeSortLayers" | "AfterLoadCanvas";

type AnimationDataKey = string;
type AnimationPersistentData = {
	[key in `GroupData${string}` | "Group"]?: { Subscriptions: AnimationDataKey[] };
};
interface AnimationPersistentStorage extends Record<string, Record<string, any>> {
	readonly AssetGroup: Record<AnimationDataKey, Record<string, { Subscriptions: AnimationDataKey[] }>>,
	/** Unknown value type; seems to be unused */
	readonly "": Record<AnimationDataKey, never>,
	/** Unknown value type; seems to be unused */
	readonly DynamicPlayerCanvas: Record<AnimationDataKey, never>,
	readonly PersistentData: Record<AnimationDataKey, AnimationPersistentData>,
	readonly Rebuild: Record<AnimationDataKey, boolean>,
	readonly RefreshTime: Record<AnimationDataKey, number>,
	readonly RefreshRate: Record<AnimationDataKey, number>,
}
type AnimationDataTypes = keyof AnimationPersistentStorage;

type FetishName =
	"Bondage" | "Gagged" | "Blindness" | "Deafness" | "Chastity" | "Exhibitionist" | "Masochism" |
	"Sadism" | "Rope" | "Latex" | "Leather" | "Metal" | "Tape" | "Nylon" | "Lingerie" | "Pet" |
	"Pony" | "ABDL" | "Forniphilia" | "Spandex"
	;

type BackgroundTag =
	"Filter by tag" | "Indoor" | "Outdoor" | "Aquatic" | "Special Events" | "SciFi & Fantasy" |
	"Club" | "College" | "Regular house" | "Dungeon" | "Asylum" | "Pandora" | "Club Cards"
	;

interface ModuleScreens {
	Character:
		| "Appearance"
		| "BackgroundSelection"
		| "Cheat"
		| "Creation"
		| "Disclaimer"
		| "FriendList"
		| "InformationSheet"
		| "Login"
		| "OnlineProfile"
		| "PasswordReset"
		| "Preference"
		| "Relog"
		| "Title"
		| "Wardrobe"
	;
	Cutscene:
		| "NPCCollaring"
		| "NPCSlaveAuction"
		| "NPCWedding"
		| "PlayerCollaring"
		| "PlayerMistress"
		| "SarahIntro"
	;
	MiniGame:
		| "Chess" | "ChestLockpick"
		| "ClubCard" | "ClubCardBuilder"
		| "DojoStruggle"
		| "GetUp"
		| "HorseWalk"
		| "Kidnap"
		| "KinkyDungeon"
		| "MagicBattle" | "MagicPuzzle"
		| "MaidCleaning" | "MaidDrinks"
		| "PlayerAuction"
		| "PuppyWalker"
		| "RhythmGame"
		| "SlaveAuction"
		| "Tennis"
		| "Therapy"
		| "WheelFortune"
		;
	Online:
		| "AdvancedRule"
		| "ChatAdmin" | "ChatAdminRoomCustomization" | "ChatBlockItem"
		| "ChatRoom" | "ChatSearch" | "ChatSelect"
		| "ForbiddenWords"
		| "GameClubCard" | "GameLARP" | "GameMagicBattle"
		| "NicknameManagement"
		| "WheelFortuneCustomize"
		;
	Room:
		| "Arcade"
		| "AsylumBedroom" | "AsylumEntrance" | "AsylumGGTS" | "AsylumMeeting" | "AsylumTherapy"
		| "Cafe" | "Cell" | "ClubCardLounge"
		| "CollegeCafeteria" | "CollegeChess" | "CollegeDetention" | "CollegeEntrance" | "CollegeTeacher" | "CollegeTennis" | "CollegeTheater"
		| "Crafting" | "DailyJob" | "Empty" | "Gambling"
		| "Infiltration" | "InfiltrationPerks"
		| "Introduction"
		| "KidnapLeague"
		| "LARP"
		| "Magic" | "MagicSchoolEscape" | "MagicSchoolLaboratory" | "MagicSchoolFindsAround"
		| "MaidQuarters" | "MainHall" | "Management" | "MovieStudio" | "Nursery"
		| "Pandora" | "PandoraPrison"
		| "Photographic"
		| "Platform" | "PlatformIntro" | "PlatformDialog" | "PlatformProfile"
		| "Poker" | "Prison"
		| "Private" | "PrivateBed" | "PrivateRansom"
		| "Sarah"
		| "Shibari"
		| "Shop" | "Shop2"
		| "SlaveMarket" | "Stable"
	;
}

type ModuleType = keyof ModuleScreens;
type ScreenName = ModuleScreens["Character"] | ModuleScreens["Cutscene"] | ModuleScreens["MiniGame"] | ModuleScreens["Online"] | ModuleScreens["Room"];
type RoomName = ModuleScreens[ModuleType];

interface RelogDataBase<T extends ModuleType> {
	Screen: ModuleScreens[T],
	Module: T,
	Character: Character | null,
	ChatRoomName: string | null,
}

type _RelogDataMap<T> = T extends ModuleType ? RelogDataBase<T> : never;
type RelogData = _RelogDataMap<ModuleType>;

/** Further options to-be passed along to {@link CommonSetScreen} */
interface ScreenSpecifierOptions {
	/** Whether this concerns a recursive {@link CommonSetScreen} call */
	recursive?: boolean;
}

type _ScreenSpecifier<T extends ModuleType> = [module: T, screen: ModuleScreens[T], options?: null | ScreenSpecifierOptions];
type ScreenSpecifier = _ScreenSpecifier<"Character"> | _ScreenSpecifier<"Cutscene"> | _ScreenSpecifier<"MiniGame"> | _ScreenSpecifier<"Online"> | _ScreenSpecifier<"Room">;

type _PartialScreenSpecifier<T extends ModuleType> = { module?: T, screen?: ModuleScreens[T] };
type PartialScreenSpecifier = _PartialScreenSpecifier<"Character"> | _PartialScreenSpecifier<"Cutscene"> | _PartialScreenSpecifier<"MiniGame"> | _PartialScreenSpecifier<"Online"> | _PartialScreenSpecifier<"Room">;

type AssetCategory = "Medical" | "Extreme" | "Pony" | "SciFi" | "ABDL" | "Fantasy" | "Smoking";

type PortalLinkStatus = "PortalLinkInvalidCode" | "PortalLinkClipboardError" | "PortalLinkValidCode" | `PortalLinkSearching${number}` | "PortalLinkDuplicateCode" | "PortalLinkTargetNotFound" | "PortalLinkEstablished";
type PortalLinkFunction = "PortalLinkFunctionLock" | "PortalLinkFunctionUnlock" | "PortalLinkFunctionCycleChastity" | `PortalLinkFunctionActivity${ActivityName}`;

/** Valid thumb icons for range slider elements */
type ThumbIcon = "lock" | "blindfold" | "lightbulb" | "player" | "rope";

//#endregion

//#region Chat

type ChatRoomLovershipEvent =
	| "CanOfferBeginDating"
	| "CanBeginDating"
	| "CanOfferBeginEngagement"
	| "CanBeginEngagement"
	| "CanOfferBeginWedding"
	| "CanBeginWedding";
type ChatRoomOwnershipEvent =
	| "CanOfferStartTrial"
	| "CanStartTrial"
	| "CanOfferEndTrial"
	| "CanEndTrial";

// TODO: Review the partial nature of the `Custom` and `Space` fields
type ChatRoomSettings = Prettify<
	Omit<ServerChatRoomData, "Character" | "Custom" | "Space">
	& Partial<Pick<ServerChatRoomData, "Custom" | "Space">>
>;
/** Parsed chat room settings as used by the `ChatAdmin` screen */
type ChatRoomAdminSettings = Prettify<ChatRoomSettings & Required<Pick<ChatRoomSettings, "MapData">>>;

/** ChatRoom results once received by the client */
type ChatRoomSearchResult = (ServerChatRoomSearchData & { DisplayName: string, Order: number });

interface ChatSearchLobbyOptions {
	/** Name of the chatroom game to play */
	Game?: ServerChatRoomGame;
	/** Name of the background to use in the lobby */
	Background?: string;
	/** Tags of allowed backgrounds when creating a room */
	BackgroundTagList?: BackgroundTag[];
}

type StimulationAction = "Kneel" | "Walk" | "Struggle" | "StruggleFail" | "Talk";

interface StimulationEvent {
	/** The chance that this event will trigger at 0 arousal */
	Chance: number;
	/** Scaling factor for chance, depending on the arousal */
	ArousalScaling?: number;
	/** Scaling factor for chance, depending on the vibe intensity */
	VibeScaling?: number;
	/** Scaling factor for chance, depending on the inflation amount */
	InflationScaling?: number;
	/** The chance that this event will trigger when talking */
	TalkChance?: number;
}

type StimulationEventType = "CrotchRope" | "Talk" | "Vibe" | "Inflated" | "Wiggling" | "PlugFront" | "PlugBack" | "PlugBoth";

interface StimulationEventItem {
	/** The item that caused the stimulation event */
		item: Item;
	/** The type of stimulation event */
		event: StimulationEventType;
	/** The chance of the event occurring */
		chance: number;
	/** Arousal boost from the event */
		arousal: number;
}

interface ChatRoomChatLogEntry {
	Chat: string;
	Garbled: string;
	Original: string;
	SenderName: string;
	SenderMemberNumber: number;
	Time: number;
}

interface IChatRoomMessageMetadata {
	/** The name of the sender character, appropriately garbled if deafened */
	senderName?: string;
	/** The character targeted by the message */
	TargetCharacter?: Character;
	AdditionalTargets?: Record<number, Character>;
	/** The character sending the message */
	SourceCharacter?: Character;
	/** The member number of the target */
	TargetMemberNumber?: number;
	/** Whether the message is considered game-initiated. Used for automatic vibe changes for example. */
	Automatic?: boolean;
	/** The group that has been interacted with to trigger the message */
	FocusGroup?: AssetItemGroup;
	/** The name of the group that has been interacted with to trigger the message */
	GroupName?: AssetGroupName;
	/** The assets referenced in the message */
	Assets?: Record<string, Asset>;
	/** The {@link CraftingItem.Name} of the assets referenced in the message (if applicable) */
	CraftingNames?: Record<string, string>;
	/** The groups referenced in the message */
	Groups?: Partial<Record<AssetGroupName, AssetGroup[]>>;
	/** How intense the shock should be */
	ShockIntensity?: number;
	ActivityCounter?: number;
	/** The triggered activity */
	ActivityName?: ActivityName;
	/** The name of the asset used for the activity */
	ActivityAsset?: Asset;
	/** The name of the chatroom, appropriately garbled */
	ChatRoomName?: string;
	/** The original, ungarbled message, if provided by the sender */
	OriginalMsg?: string;
	/** The ID of the message being replied to */
	ReplyId?: string;
	/** The ID of the message */
	MsgId?: string;
	/** Whether the sender has super powers active (only in map view) */
	HasSuperPowers?: boolean;
}

/**
 * A metadata extractor for a given message.
 *
 * @param data - The chat message to extract from.
 * @param sender - The character that sent the message.
 * @returns An object with the following keys:
 *  - `metadata`: an object for the extracted metadata (key/value)
 *  - `substitutions`: an array of [tag, substitutions] to perform on the message.
 * @returns null if the extraction has nothing to report.
 */
type ChatRoomMessageExtractor =
	(data: ServerChatRoomMessage, sender: Character) => { metadata: IChatRoomMessageMetadata, substitutions: CommonSubtituteSubstitution[] } | null;

/**
 * A chat message handler.
 *
 * This is used in ChatRoomMessage to perform filtering and actions on
 * the received message. You can register one of those with
 * ChatRoomRegisterMessageHandler if you need to peek at incoming messages.
 *
 * Message processing is done in three phases:
 * - all pre-handlers are called
 * - metadata extraction & tag substitutions are collected
 *   from the message's dictionary, then latter are applied to
 *   the message's contents.
 * - finally, post-handlers are called.
 *
 * The handler's priority determines when the handler will get executed:
 * - Negative values make the handler run before metadata extraction
 * - Positive values make it run afterward.
 * In both cases, lower values mean higher priority, so -100 handler will
 * run before a -1, and a 1 handler will run before a 100.
 *
 * The return from the callback determines what will happen: if it's true,
 * message processing will stop, making the filter act like a handler.
 * If it's false, then it will continue. You can also return an object with
 * a `msg` property if the handler is a transformation and wishes to update
 * the message's contents inflight and/or a `skip` property if you'd like
 * to cause a subsequent handler to not be called.
 *
 * Note that the in-flight message is only escaped when it gets
 * sent to the chat log via ChatRoomMessageDisplay. If you're manipulating
 * that by any other means, make sure to call ChatRoomEscapeEntities on its
 * content to close any injection attacks.
 *
 * A few notable priority values are:
 *
 * -200: ghosted player cutoff
 * -1: default Hidden message processing (and cutoff)
 * 0: emotes reformatting
 * 100: sensory-deprivation processing
 * 200: automatic actions on others' cutoff
 * 300: sensory-deprivation cutoff.
 * 500: usually output handlers. That's when audio, notifications and the
 *      message being added to the chat happens.
 *
 * Hidden messages never make it to post-processing.
 *
 */
interface ChatRoomMessageHandler {
	/** A short description of what the handler does. For debugging purposes */
	Description?: string;

	/**
	 * This handler's priority, used to determine when the code should run.
	 */
	Priority: number;

	/**
	 * Actual action to perform.
	 * @param data - The chat message to handle.
	 * @param sender - The character that sent the message.
	 * @param msg - The formatted string extracted from the message.
	 *              If the handler is in "post" mode, all substitutions have been performed.
	 * @param metadata - The collected metadata from the message's dictionary, only available in "post" mode.
	 * @returns {boolean} true if the message was handled and the processing should stop, false otherwise.
	 */
	Callback: (data: ServerChatRoomMessage, sender: OnlineCharacter, msg: string, metadata?: IChatRoomMessageMetadata) => boolean | { msg?: string; skip?: (handler: ChatRoomMessageHandler) => boolean };
}

//#endregion

/**
 * Make all properties in T mutable.
 * Opposite of {@link Readonly}
 */
type Mutable<T> = {
		-readonly[P in keyof T]: T[P];
};

/**
 * Normalizes a type for cleaner IntelliSense.
 *
 * Forces TypeScript to resolve intersections and mapped types into
 * a readable object shape without changing the original type behavior.
 *
 * @template T
 */
type Prettify<T> = {
  [K in keyof T]: T[K];
// eslint-disable-next-line @typescript-eslint/no-redundant-type-constituents
} & unknown;

/**
 * A type that can be a value or a function returning that value.
 */
type Thunk<T, A extends readonly unknown[] = []> = T | ((...args: A) => T);

declare function CommonUnwrapThunk<T>(thunk: Thunk<T>): T;
declare function CommonUnwrapThunk<T, A extends readonly unknown[]>(thunk: Thunk<T, A>, ...args: A): T;

//#region Assets

type IAssetFamily = "Female3DCG";

interface AssetGroup {
	readonly Family: IAssetFamily;
	readonly Name: AssetGroupName;
	readonly Description: string;
	readonly Asset: readonly Asset[];
	readonly Category: 'Appearance' | 'Item' | 'Script';
	readonly IsDefault: boolean;
	readonly IsRestraint: boolean;
	readonly AllowNone: boolean;
	readonly AllowColorize: boolean;
	readonly AllowCustomize: boolean;
	readonly Random?: boolean;
	readonly ColorSchema: readonly BCColor[];
	readonly ParentSize: AssetGroupName | "";
	readonly ParentColor: AssetGroupName | "";
	readonly Clothing: boolean;
	readonly Underwear: boolean;
	readonly BodyCosplay: boolean;
	readonly Hide?: readonly AssetGroupName[];
	readonly Block?: readonly AssetGroupItemName[];
	readonly Zone?: readonly RectTuple[];
	readonly SetPose?: readonly AssetPoseName[];
	readonly PoseMapping: AssetPoseMapping;
	readonly AllowExpression?: readonly ExpressionName[];
	readonly Effect: readonly EffectName[];
	readonly MirrorGroup: AssetGroupName | "";
	readonly RemoveItemOnRemove: readonly Readonly<{ Group: AssetGroupItemName; Name: AssetName; TypeRecord?: TypeRecord }>[];
	readonly DrawingPriority: number;
	readonly DrawingBlink: boolean;
	readonly InheritColor: AssetGroupName | null;
	readonly PreviewZone?: RectTuple;
	readonly DynamicGroupName: AssetGroupName;
	// FIXME: Unused?
	readonly Reposition?: {
		Group?: string;
		ShiftX?: number;
		ShiftY?: number;
	}[];

	readonly MirrorActivitiesFrom?: AssetGroupItemName;
	readonly ArousalZone?: AssetGroupItemName;
	readonly ArousalZoneID?: number;

	readonly ExpressionPrerequisite?: readonly AssetPrerequisite[];
	readonly HasPreviewImages: boolean;
	/** Return whether this group belongs to the `Appearance` {@link AssetGroup.Category} */
	IsAppearance(): this is AssetAppearanceGroup;
	/** Return whether this group belongs to the `Item` {@link AssetGroup.Category} */
	IsItem(): this is AssetItemGroup;
	/** Return whether this group belongs to the `Script` {@link AssetGroup.Category} */
	IsScript(): this is AssetScriptGroup;
	HasExpression(): this is AssetExpressionGroup;
	/** Return whether this is a body group (hair, eyes, etc.), as opposed to clothing. */
	IsBody(): this is AssetAppearanceGroup;
}

/** An AssetGroup subtype for the `Appearance` {@link AssetGroup.Category} */
interface AssetAppearanceGroup extends AssetGroup {
	readonly Category: "Appearance";
	readonly Name: AssetGroupBodyName;
	readonly IsRestraint: false;
	readonly Effect: readonly Exclude<EffectName, GagEffectName | BlindEffectName | DeafEffectName | BlurEffectName>[];
}

/** An AssetGroup subtype for the `Item` {@link AssetGroup.Category} */
interface AssetItemGroup extends AssetGroup {
	readonly Category: "Item";
	readonly Name: AssetGroupItemName;
	readonly Underwear: false;
	readonly BodyCosplay: false;
	readonly Clothing: false;
	readonly IsDefault: false;
	readonly Zone: readonly RectTuple[];
}

/** An AssetGroup subtype for the `Script` {@link AssetGroup.Category} */
interface AssetScriptGroup extends AssetGroup {
	readonly Category: "Script";
	readonly Name: AssetGroupScriptName;
	readonly IsRestraint: false;
	readonly BodyCosplay: false;
	readonly Underwear: false;
	readonly Clothing: false;
	readonly IsDefault: false;
}


/** An AssetGroup subtype for groups that allows expressions */
interface AssetExpressionGroup extends AssetAppearanceGroup {
	readonly Name: ExpressionGroupName;
	readonly AllowExpression: readonly ExpressionName[];
}

/** A type mapping all asset group names to their respective, {@link AssetGroup.Category}-specific group type */
type AssetGroupMapping = (
	{ [key in AssetGroupBodyName]: AssetAppearanceGroup }
	& { [key in AssetGroupItemName]: AssetItemGroup }
	& { [key in AssetGroupScriptName]: AssetScriptGroup }
);

/** An object defining a drawable layer of an asset */
interface AssetLayer {
	/** The name of the layer - may be null if the asset only contains a single default layer */
	readonly Name: LayerName | null;
	/** Specify a body type to override the asset with. */
	readonly StyleOverride?: BodyStyle[];
	readonly CreateLayerTypesOverride?: number[];
	/** Specify a list of CLT asset layers to override. */
	readonly AllowColorize: boolean;
	/** if not null, specifies that this layer should always copy the color of the named layer */
	readonly CopyLayerColor: LayerName | null;
	/** specifies the name of a color group that this layer belongs to. Any layers within the same color group can be colored together via the item color UI */
	readonly ColorGroup: string | null;
	/** whether or not this layer can be colored in the coloring UI */
	readonly HideColoring: boolean;
	/** A record mapping stringified {@link PartialType} values to a set of unique IDs. */
	readonly AllowTypes: AllowTypes.Data | null;
	/** An object mapping pose names to group names from which to inherit body sizes. */
	readonly ParentGroup: ParentGroup.Data;
	/** An array of objects mapping poses to other poses to determine their draw folder */
	readonly PoseMapping: Readonly<AssetPoseMapping>;
	/** The drawing priority of this layer. Inherited from the parent asset/group if not specified in the layer definition. */
	readonly Priority: number;
	readonly InheritColor: AssetGroupName | null;
	readonly Alpha: readonly Alpha.Data[];
	readonly FullAlpha: boolean;
	/** The asset that this layer belongs to */
	readonly Asset: Asset;
	readonly DrawingLeft: TopLeft.Data;
	readonly DrawingTop: TopLeft.Data;
	readonly HideAs?: Readonly<{ Group: AssetGroupName; Asset?: AssetName }>;
	/** That layer is drawing at a fixed Y position */
	readonly FixedPosition?: boolean;
	readonly HasImage: boolean;
	readonly Opacity: number;
	readonly MinOpacity: number;
	readonly MaxOpacity: number;
	readonly BlendingMode: GlobalCompositeOperation;
	readonly TextureMask?: AssetLayerMaskTexureDefinition;
	readonly LockLayer: boolean;
	readonly MirrorExpression?: AssetGroupName;
	/**
	 * Preset colors for this layer.
	 *
	 * The first entry is the layer's default color. Further entries are reserved for a future extension of
	 * layer color cycling and palette selection for randomized appearance.
	 * Colorable layers always have at least one entry, and layers that copy another layer's colors share this list.
	 * Non-colorable layers get an empty list.
	 */
	readonly Color: readonly BCColor[];
	/** The coloring index for this layer, into {@link Item.Color} and {@link Asset.DefaultColor} */
	readonly ColorIndex: number;
	/**
	 * Any group-specific alpha masks that should be applied when drawing the layer.
	 * Only available on layers that have been created prior to drawing
	 */
	readonly GroupAlpha?: readonly Alpha.Data[];
	/**
	 * A list of {@link TypeRecord} keys for which a single layer expects multiple type-specific .png files.
	 *
	 * By default files are expected for _all_ option indices associated with the key(s), unless the valid option set has been narrowed down according to {@link AssetLayer.AllowTypes}.
	 */
	readonly CreateLayerTypes: readonly string[];
	/* Specifies that this layer should not be drawn if the character is wearing any item with the given attributes */
	readonly HideForAttribute: readonly AssetAttribute[] | null;
	/* Specifies that this layer should not be drawn unless the character is wearing an item with one of the given attributes */
	readonly ShowForAttribute: readonly AssetAttribute[] | null;
	/** Used along with a hook to make layers of an asset disappear in some cases. */
	readonly Visibility: "Player" | "AllExceptPlayerDialog" | "Others" | "OthersExceptDialog" | "Owner" | "Lovers" | "Mistresses" | null;
	/**
	 * A dict mapping colors to custom filename suffices.
	 * The "HEX_COLOR" key is special-cased to apply to all color hex codes.
	 */
	readonly ColorSuffix: Readonly<Partial<Record<"HEX_COLOR" | BCColor, BCColor>>> | null;
}

interface TintDefinition {
	Color: number | HexColor;
	Strength: number;
	DefaultColor?: HexColor;
}

interface ResolvedTintDefinition extends TintDefinition {
	Item: Item;
}

interface ExpressionTriggerBase<GroupName extends ExpressionGroupName> {
	Group: GroupName;
	Name: ExpressionNameMap[GroupName];
	Timer: number;
}
type ExpressionTriggerMap<T> = T extends ExpressionGroupName ? ExpressionTriggerBase<T> : never;
type ExpressionTrigger = ExpressionTriggerMap<ExpressionGroupName>;

interface ExpressionItem {
	Appearance: Item,
	Group: ExpressionGroupName,
	CurrentExpression: null | ExpressionName,
	ExpressionList: ExpressionName[],
}

interface ExpressionPair {
	Group: Exclude<ExpressionGroupName, "Eyes2">,
	Expression: null | ExpressionName,
}

type RemoveOnItemRemove = {
	/** The optional name of the item within the to-be removed group. Ignored if an empty string is passed */
	readonly Name: AssetName;
	/** The name of the to-be removed group */
	readonly Group: AssetGroupName;
	/** The optional type of the to-be removed item */
	readonly TypeRecord?: TypeRecord;
};

/**
 * The internal Asset definition of an asset.
 *
 * See {@link AssetDefinition} in Female3DCG.d.ts for documentation.
 */
interface Asset {
	readonly Name: AssetName;
	readonly Description: string;
	readonly Group: AssetGroup;
	readonly ParentItem?: AssetName;
	readonly Enable: boolean;
	readonly Visible: boolean;
	readonly NotVisibleOnScreen?: readonly RoomName[];
	readonly Wear: boolean;
	readonly Activity: ActivityName | null;
	readonly AllowActivity?: readonly ActivityName[];
	readonly ActivityAudio?: readonly AudioEffectName[];
	readonly ActivityExpression: Readonly<Partial<Record<ActivityName, readonly ExpressionTrigger[]>>>;
	readonly AllowActivityOn: readonly AssetGroupItemName[];
	readonly InventoryID?: number;
	readonly BuyGroup?: string;
	readonly Effect: readonly EffectName[];
	readonly Bonus?: AssetBonusName;
	readonly Block: readonly AssetGroupItemName[];
	readonly Expose: readonly AssetGroupItemName[];
	readonly Hide?: readonly AssetGroupName[];
	readonly HideItem?: readonly AssetFullName[];
	readonly HideItemExclude: readonly AssetFullName[];
	readonly HideItemAttribute: readonly AssetAttribute[];
	readonly Require: readonly AssetGroupBodyName[];
	readonly SetPose?: readonly AssetPoseName[];
	// Only on BodyStyle
	readonly DrawOffset?: readonly {
		Group?: AssetGroupName;
		Asset?: AssetName;
		Layer?: LayerName[];
		X?: number;
		Y?: number;
	}[];
	readonly AllowActivePose?: readonly AssetPoseName[];
	readonly Value: number;
	readonly NeverSell: boolean;
	readonly Difficulty: number;
	readonly SelfBondage: number;
	readonly SelfUnlock: boolean;
	readonly ExclusiveUnlock: boolean;
	readonly Random: boolean;
	readonly RemoveAtLogin: boolean;
	readonly WearTime: number;
	readonly RemoveTime: number;
	readonly RemoveTimer: number;
	readonly MaxTimer: number;
	readonly HeightModifier: number;
	/**
	 * The height of the character as set in the special `Height` appearance group.
	 *
	 * Is represented by a number in the `[0.9, 1.0]` interval.
	 */
	readonly ZoomModifier: number;
	readonly Prerequisite: readonly AssetPrerequisite[];
	readonly Extended: boolean;
	readonly AlwaysExtend: boolean;
	readonly AlwaysInteract: boolean;
	readonly AllowLock: boolean;
	readonly LayerVisibility: boolean;
	readonly IsLock: boolean;
	readonly PickDifficulty: number;
	readonly OwnerOnly: boolean;
	readonly LoverOnly: boolean;
	readonly FamilyOnly: boolean;
	readonly ExpressionTrigger?: readonly ExpressionTrigger[];
	readonly RemoveItemOnRemove: readonly RemoveOnItemRemove[];
	readonly AllowEffect?: readonly EffectName[];
	readonly AllowBlock: readonly AssetGroupItemName[];
	readonly AllowHide?: readonly AssetGroupName[];
	readonly AllowHideItem?: readonly AssetFullName[];
	readonly AllowTighten: boolean;
	/**
	 * The default color of the item.
	 *
	 * An array of length {@link Asset.ColorableLayerCount}, containing the first color of each layer's color schema, in {@link AssetLayer.ColorIndex} order.
	 */
	readonly DefaultColor: readonly BCColor[];
	readonly EditOpacity: boolean;
	readonly Audio?: AudioEffectName;
	readonly Category?: readonly AssetCategory[];
	readonly Fetish?: readonly FetishName[];
	/** See {@link BackgroundsList} */
	readonly CustomBlindBackground?: string;
	readonly ArousalZone: AssetGroupItemName;
	readonly IsRestraint: boolean;
	readonly BodyCosplay: boolean;
	readonly OverrideBlinking: boolean;
	readonly DialogSortOverride?: DialogSortOrder;
	readonly DynamicDescription: (this: Asset, C: Character) => string;
	readonly DynamicPreviewImage: (C: Character) => string;
	readonly DynamicAllowInventoryAdd: (C: Character) => boolean;
	readonly DynamicName: (this: Asset, C: Character) => AssetName;
	readonly DynamicGroupName: AssetGroupName;
	readonly DynamicActivity: (C: Character) => ActivityName | null | undefined;
	readonly DynamicAudio: ((C: Character) => AudioEffectName) | null;
	readonly AllowRemoveExclusive: boolean;
	readonly InheritColor: null | AssetGroupName;
	readonly DynamicBeforeDraw: boolean;
	readonly DynamicAfterDraw: boolean;
	readonly DynamicScriptDraw: boolean;
	/** A list of {@link TypeRecord} keys for which a single layer expects multiple type-specific .png files. */
	readonly CreateLayerTypes: readonly string[];
	/** A record that maps {@link ExtendedItemData.name} to a set with all option indices that support locks */
	readonly AllowLockType: null | Partial<Record<string, Set<number>>>;
	/** @deprecated Removed without replacement: items _must_ support a "color all layers" button (to the extent that the item is colorable in the first place) */
	readonly AllowColorizeAll?: never;
	readonly AvailableLocations: readonly (RoomName | ServerChatRoomSpace)[];
	readonly OverrideHeight?: Readonly<AssetOverrideHeight>;
	readonly DrawLocks: boolean;
	readonly AllowExpression?: readonly ExpressionName[];
	readonly MirrorExpression?: AssetGroupName;
	readonly FixedPosition: boolean;
	readonly Layer: readonly AssetLayer[];
	/** The number of color slots. `0` when the asset has no colorable layer. */
	readonly ColorableLayerCount: number;
	readonly Archetype?: ExtendedArchetype;
	readonly Attribute: readonly AssetAttribute[];
	readonly PreviewIcons: readonly InventoryIcon[];
	readonly Tint: readonly Readonly<TintDefinition>[];
	readonly AllowTint: boolean;
	readonly DefaultTint?: HexColor;
	readonly Gender?: AssetGender;
	readonly CraftGroup: string;
	readonly ExpressionPrerequisite?: readonly AssetPrerequisite[];
	readonly AllowColorize: boolean;
}

//#endregion

/** See {@link CharacterAppearanceGetCurrentValue} */
interface CharacterAppearanceValues {
	/** See {@link Asset.Name} */
	Name: AssetName;
	/** See {@link Asset.Description} */
	Description: string;
	/** See {@link Asset.DefaultColor} and {@link Item.Color} */
	Color: ItemColor;
	/** The index within {@link Character.Apperance} */
	ID: number;
	/** See {@link Asset.Effect} */
	Effect: readonly EffectName[];
	/** The asset */
	Asset: Asset;
	/** The item */
	Full: Item;
	/** See {@link Asset.ZoomModifier} */
	Zoom: number;
}

type ItemBundle = ServerItemBundle;

/** A tuple-based version of {@link ItemBundle} */
type WardrobeItemBundle = [
	Name: AssetName,
	Group: AssetGroupName,
	Color?: ItemColor,
	Property?: ItemPropertiesMinimized,
];

/** An AppearanceBundle is whole minified appearance of a character */
type AppearanceBundle = ItemBundle[];

interface ClipboardItemBundle {
	/** The item's asset group name */
	G: AssetGroupName;
	/** The item's asset name */
	A: AssetName;
	/** The item's color */
	C: BCColor[];
}

type ClipboardAppearanceBundle = ClipboardItemBundle[];

interface Pose {
	Name: AssetPoseName;
	Category: AssetPoseCategory;
	AllowMenu?: true;
	/** Only show in menu if an asset supports it */
	AllowMenuTransient?: true;
	OverrideHeight?: AssetOverrideHeight;
	MovePosition?: { Group: AssetGroupName; X: number; Y: number; }[];
}

type ActivityNameBasic = "Bite" | "Brush" | "Caress" | "Choke" | "Clean" | "Cuddle" | "FrenchKiss" |
	"GagKiss" | "GaggedKiss" | "Grope" | "HandGag" | "Kick" |
	"Kiss" | "Lick" | "MassageFeet" | "MassageHands" | "MasturbateFist" |
	"MasturbateFoot" |"MasturbateHand" | "MasturbateTongue" |
	"ChewItem" | "MoanGag" | "MoanGagAngry" | "MoanGagGiggle" | "MoanGagGroan" | "MoanGagTalk" |
	"MoanGagWhimper" | "Nibble" | "Nod" | "PenetrateFast" |
	"PenetrateSlow" | "Pet" | "Pinch" | "PoliteKiss" | "Pull" |
	"RestHead" | "Rub" | "Scratch" | "Sit" | "Slap" | "Spank" | "Step" | "StruggleArms" | "StruggleLegs" |
	"Suck" | "SuckPenetrateItem" | "DeepThroat" | "TakeCare" | "Tickle" | "Whisper" | "Wiggle" |
	"SistersHug" | "BrothersHandshake" | "SiblingsCheekKiss" | "SiblingsHug" | "CollarGrab" | "SpitOutGag"
;

type ActivityNameItem =
	| "PowderItem"
	| "ShakeItem"
	| "SpitItem"
	| "Inject"
	| "MasturbateItem"
	| "PenetrateItem"
	| "ChewItem"
	| "PourItem"
	| "RollItem"
	| "RubItem"
	| "BrushItem"
	| "ShockItem"
	| "SipItem"
	| "SpankItem"
	| "SqueezeItem"
	| "TickleItem"
	| "EatItem"
	| "Scratch"
	| "ThrowItem"
	| "GagItem"
	| "MouthBlockedItem"
;

type ActivityName = ActivityNameBasic | ActivityNameItem;

type ActivityPrerequisite =
	"AssEmpty" | "CantUseArms" | "CantUseFeet" | "CanUsePenis" | "CanUseTongue" | "HasVagina" | "IsGagged" | "MoveHead" |
	`Needs-${ActivityNameItem}` |
	`TargetNeeds-${ActivityNameItem}` |
	"TargetCanUseTongue" | "TargetKneeling" | "TargetMouthBlocked" | "TargetMouthOpen" | "TargetZoneAccessible" | "TargetZoneNaked" |
	"UseArms" | "UseFeet" | "UseHands" | "UseMouth" | "UseTongue" | "VulvaEmpty" | "ZoneAccessible" | "ZoneNaked" |
	"Sisters" | "Brothers" | "SiblingsWithDifferentGender" | "SiblingsNeutral" | "Collared" | "MouthBlocked"
;

interface Activity {
	Name: ActivityName;
	ActivityID: number,
	MaxProgress: number;
	MaxProgressSelf?: number;
	Prerequisite: ActivityPrerequisite[];
	Target: AssetGroupItemName[];
	TargetSelf?: AssetGroupItemName[] | true;
	/**
	 * Determines which item(s) are elligble for a `Needs-${}` or `TargetNeeds-${}` activities when dealing with multiple item candidates:
	 * * `outer`: Pick the item candidates not blocked by any other candidates.
	 *   Can be used for letting gag-based activities use the outer gag.
	 * * `outerFuzzy`: Like `outer`, but if the candidates are blocked by any other worn non-candidates then those are used instead; promoting them to candidates.
	 *   Can be used for letting gag-based activities use the outer gag or, if it's blocked by something like a hood, use that instead.
	 * * `outerStrict`: Like `outer`, but if the candidates are blocked by any other worn non-candidates then they are invalidated.
	 * * `inner`: Pick the item candidates not blocking any other candidates.
	 *   Can be used for letting gag-based activites use the inner gag.
	 * * `innerFuzzy`: Like `inner`, but if the candidates are blocking any other worn non-candidates then those are used instead; promoting them to candidates.
	 *   Can be used for letting gag-based activites use the inner gag or, if there's a non-gagging gag underneath (e.g. the medical mask), use that instead.
	 * * `innerStrict`: Like `inner`, but if the candidates are blocking any other worn non-candidates then they are invalidated.
	 * * `all`: All item candidates are considered elligble.
	 *
	 * @default
	 * "outerStrict"
	 */
	BlockedItemTarget?: "inner" | "outer" | "innerFuzzy" | "outerFuzzy" | "innerStrict" | "outerStrict" | "all";
	/** used for setting {@link ExtendedItemAutoPunishHandled} */
	MakeSound?: boolean;
	/** An action that trigger when that activity is used */
	StimulationAction?: StimulationAction;
	/** The default expression for that activity. Can be overriden using ActivityExpression on the asset */
	ActivityExpression?: ExpressionTrigger[];
}

type ItemActivityRestriction = "blocked" | "limited";

interface ItemActivity {
	/** The activity performed */
	Activity: Activity;
	/** The target group of the activity */
	Group: AssetGroupName;
	/** An optional item used for the activity. Null if the player is used their hand, for example. */
	Item?: Item;
	/** Whether the item is blocked or limited on the target character, or unavailable because the player is blocked. Undefined means no restriction. */
	Blocked?: ItemActivityRestriction;
}

type ItemColor = BCColor | BCColor[];

/**
 * An item is a pair of asset and its dynamic properties that define a worn asset.
 *
 * See the {@link AppearanceItem} namespace for item construction helpers.
 */
interface Item {
	/** The underlying asset */
	readonly Asset: Asset;
	/**
	 * The item's color of length {@link Asset.ColorableLayerCount}.
	 *
	 * See {@link Asset.DefaultColor} for the default value.
	 */
	Color: BCColor[];
	/**
	 * The item's struggle difficulty.
	 *
	 * See {@link Asset.Difficulty} for the default value.
	 */
	Difficulty: number;
	/**
	 * Optional crafting data.
	 *
	 * Absent by default.
	 */
	Craft?: CraftingPartialItem;
	/**
	 * Any other miscellaneous item data.
	 *
	 * Defaults to {@link ExtendedItemInit}-specific properties for extended items and is empty otherwise.
	 */
	Property: ItemProperties;
}

/** An item properties subtype with a guaranteed opacity field. */
interface ItemColorProperties extends ItemProperties {
	Opacity: number[];
}

/** An item subtype with a guaranteed color and opacity field. */
interface ItemColorItem extends Item {
	Color: BCColor[];
	Property: ItemColorProperties;
}

type FavoriteIcon = "Favorite" | "FavoriteBoth" | "FavoritePlayer";
type ItemEffectIcon = "BlindLight" | "BlindNormal" | "BlindHeavy" | "DeafLight" | "DeafNormal" | "DeafHeavy" | "GagLight" | "GagNormal" | "GagHeavy" | "GagTotal" | "Freeze" | "Block";
type ShopIcon = "Extended" | "BuyGroup";
type InventoryIcon = (
	FavoriteIcon
	| ItemEffectIcon
	| "AllowedLimited"
	| "Handheld"
	| "Locked"
	| "LoverOnly"
	| "FamilyOnly"
	| "OwnerOnly"
	| "Unlocked"
	| "Blocked"
	| AssetLockType
	| ShopIcon
);

interface InventoryBundle {
	Group: AssetGroupName;
	Name: AssetName;
}

type InventoryItem = InventoryBundle & Item;

declare namespace InventoryPrerequisiteConflicts {
	type ErrMessage = "" | "CannotBeUsedOverGag" | "MustBeUsedOverGag";
}

/** Options for {@link InventoryRemove} */
interface InventoryRemoveOptions {
	/**
	 * A custom list of sub-item removals; generally useful when _swapping_ an item for one with an intersecting {@link Asset.RemoveItemOnRemove}.
	 *
	 * Defaults to {@link Asset.RemoveItemOnRemove}.
	 */
	removeItemOnRemove?: readonly RemoveOnItemRemove[];
	/**
	 * Whether to trigger {@link CharacterRefresh} on a successful item removal.
	 * @default true
	 */
	refresh?: boolean;
}

type SkillType = "Bondage" | "SelfBondage" | "LockPicking" | "Evasion" | "Willpower" | "Infiltration" | "Dressage";

interface Skill {
	Type: SkillType;
	Level: number;
	Progress: number;
	Ratio?: number;
	ModifierLevel?: number;
	ModifierTimeout?: number;
}

type ReputationType =
	"Dominant" | "Kidnap" | "ABDL" | "Gaming" | "Maid" | "LARP" | "Asylum" | "Gambling" |
	"HouseMaiestas" | "HouseVincula" | "HouseAmplector" | "HouseCorporis";

interface Reputation {
	Type: ReputationType;
	Value: number;
}

interface Ownership {
	Name: string;
	MemberNumber: number;
	Notes?: string;
	Stage: 0 | 1;
	Start: number;
}

interface Lovership {
	/** The name of the loved one. */
	Name: string;
	/** The member number of the loved one. Only exists for online characters */
	MemberNumber?: number;
	/** The stage of the love. 0 is Girlfriend, 1 is Fiancée, 2 is Wife */
	Stage?: 0 | 1 | 2;
	/** The timestamp of the beginning of the relationship */
	Start?: number;
	// Bad data sometimes received from server
	BeginDatingOfferedByMemberNumber?: never;
	BeginEngagementOfferedByMemberNumber?: never;
	BeginWeddingOfferedByMemberNumber?: never;
}


/**
 * A listener for KeyboardEvents
 *
 * Cheat-sheet about how to do key checks with it:
 * - {@link KeyboardEvent.code} is the layout-insensitive code
 * for the key (so KeyA, Space, etc.) Use this if you want to
 * keep the QWERTY location, like movement keys.
 *
 * {@link KeyboardEvent.key} is the layout-dependent string
 * for the key (so "a" (or "q" on AZERTY), "A" (or "Q"), " ", etc.)
 * Use this if you want the key to correspond to what's actually on
 * the user's keyboard.
 *
 * @see {@link CommonKeyMove}
 */
type KeyboardEventListener = (event: KeyboardEvent) => boolean;
type MouseEventListener = (event: PointerEvent) => void;
type MouseWheelEventListener = (event: WheelEvent) => void;
type ClipboardEventListener = (event: ClipboardEvent) => void;

type VoidHandler = () => void;

type ScreenLoadHandler = () => Promise<void>;
type ScreenUnloadHandler = VoidHandler;
type ScreenDrawHandler = VoidHandler;
type ScreenRunHandler = (time: number) => void;
type ScreenResizeHandler = (load: boolean) => void;
type ScreenExitHandler = VoidHandler;

interface ScreenFunctions {
	/**
	 * Called each frame
	 * @param {number} time - The current time for frame
	 */
	Run?: ScreenRunHandler;
	/**
	 * Called if the user presses the mouse button or touches the touchscreen on the canvas
	 * @param {PointerEvent} event - The event that triggered this
	 */
	MouseDown?: MouseEventListener;
	/**
	 * Called if the user releases the mouse button or the touchscreen on the canvas
	 * @param {PointerEvent} event - The event that triggered this
	 */
	MouseUp?: MouseEventListener;
	/**
	 * Called if the user moves the mouse cursor or the touch on the touchscreen over the canvas
	 * @param {PointerEvent} event - The event that triggered this
	 */
	MouseMove?: MouseEventListener;
	/**
	 * Called if the user moves the mouse wheel on the canvas
	 * @param {PointerEvent} event - The event that triggered this
	 */
	MouseWheel?: MouseWheelEventListener;
	/**
	 * Called if the user clicks on the canvas
	 * @param {PointerEvent} event - The event that triggered this
	 */
	Click?: MouseEventListener;
	/**
	 * Called on a canvas right-click
	 * @param {PointerEvent} event - The event that triggered this
	 */
	RightClick?: MouseEventListener;

	/** Called when screen is loaded using `CommonSetScreen` */
	Load?: ScreenLoadHandler
	/** Called when this screen is being replaced */
	Unload?: ScreenUnloadHandler;
	/** Called each frame when the screen needs to be drawn. */
	Draw?: ScreenDrawHandler;
	/**
	 * Called when screen size or position changes or after screen load
	 * @param {boolean} load - If the reason for call was load (`true`) or window resize (`false`)
	 */
	Resize?: ScreenResizeHandler;
	/**
	 * Called if the the user presses any key
	 * @param {KeyboardEvent} event - The event that triggered this
	 */
	KeyDown?: KeyboardEventListener;
	/**
	 * Called if the user releases a pressed key
	 * @param {KeyboardEvent} event - The event that triggered this
	 */
	KeyUp?: KeyboardEventListener;
	/**
	 * Called if the user pastes some content
	 * @param {ClipboardEvent} event - The event that triggered this
	 */
	Paste?: ClipboardEventListener;
	/** Called when user presses Esc */
	Exit?: ScreenExitHandler;
}

//#region Characters

/** The different types of (mutually exclusive) permissions an item or item option can have */
type ItemPermissionMode = "Default" | "Block" | "Limited" | "Favorite";

/**
 * A struct for representing an item with special permissions (limited, favorited, etc) in the client.
 */
interface ItemPermissions {
	/** Whether the item is hidden */
	Hidden: boolean;
	/** The permission associated with the item */
	Permission: ItemPermissionMode;
	/** The permission associated with specific extended options of the item */
	TypePermissions: Record<string, ItemPermissionMode>;
}

interface ScriptPermission {
	permission: number;
}

type ScriptPermissionProperty = "Hide" | "Block";

type ScriptPermissionLevel = "Self" | "Owner" | "Lovers" | "Friends" | "Whitelist" | "Public";

type ScriptPermissions = Record<ScriptPermissionProperty, ScriptPermission>;

interface DialogLine {
	Stage: string;
	NextStage: string | null;
	Option: string | null;
	Result: string | null;
	Function: string | null;
	Prerequisite: string | null;
	Group: string | null;
	Trait: string | null;
}

interface DialogInfo<T extends ModuleType> {
	module: T;
	screen: ModuleScreens[T];
	name: string;
}

declare namespace DialogLeave {
	/** Further options for {@link DialogLeave} */
	export interface Options {
		/** Whether to call the {@link ScreenLoadHandler} and {@link ScreenResizeHandler} functions of the current screen after leaving the dialog */
		reload?: boolean;
	}
}

/** The packed representation of a Private Room NPC */
interface PrivateCharacterData {
	Name: string;
	Love: number;
	Title: TitleName;
	Trait: NPCTrait[];
	Cage: boolean;
	Owner: string;
	Lover: string;
	AssetFamily: "Female3DCG";
	Appearance: AppearanceBundle,
	AppearanceFull: AppearanceBundle,
	ArousalSettings: Character["ArousalSettings"];
	Event: NPCEvent[];
	FromPandora?: boolean;
}

type PrivateActivityType =
	| "Kiss"
	| "FrenchKiss"
	| "Caress"
	| "Rub"
	| `Masturbate${"Hand" | "Tongue" | "Player" | "Self"}`
	| "Underwear"
	| "Naked"
	| "Bed"
	| `Egg${"Insert" | "SpeedUp" | "SpeedDown"}`
	| `Lover${"Lock" | "Unlock"}`
	| `${"Lock" | "Unlock"}Belt`
	| "Skip1" | "Skip2"
	;

type PrivatePunishmentType =
	| "Cage"
	| "Bound"
	| "BoundPet"
	| "ChastityBra"
	| "ChastityBelt"
	| "ForceNaked"
	| `Confiscate${"Key" | "Crop" | "Whip"}`
	| "SleepCage"
	| "LockOut"
	| "Cell"
	| "OwnerLocks"
	| "Asylum"
	| ""
;

type CharacterOnlineStatus =
	| "Crawl"
	| "Preference"
	| "Shop"
	| "Struggle"
	| "Talk"
	| "Wardrobe"
	| ""
	| "null"
	| null
;

interface Character {
	/**
	 * The character's cache slot ID in the Character array
	 *
	 * Usually meaningless, except that ID 0 is always the player,
	 * but please use `IsPlayer()` instead of checking that.
	 */
	ID: number;
	/**
	 * The unique identifier for the character
	 *
	 * A value of `""` indicates the player before the login happens
	 */
	CharacterID: string;
	/** The type of character: online, npc, or simple */
	Type: CharacterType;
	/**
	 * The character's account name
	 *
	 * Note that it's only meaningful for the logged in player as the server never provides account names.
	 * Online characters will use `"Online-"` plus their character ID, NPCs will have their dialog identifier,
	 * and simple characters set it to CharacterID.
	 */
	AccountName: string;
	/**
	 * The character's loaded dialog info
	 */
	DialogInfo?: DialogInfo<any>;
	/** The asset family used by the character */
	AssetFamily: IAssetFamily;
	Name: string;
	Nickname?: string; // technically never as it's Online-only
	Owner: string;
	Lover?: string;
	Money: number;
	Inventory: InventoryItem[];
	InventoryData?: string;
	/**
	 * @private
	 * @see {@link Character.Appearance}
	 */
	_Appearance: readonly Item[];
	/**
	 * The items worn by the character.
	 *
	 * Should not be assigned or mutated directly; use one of the following four functions instead:
	 * * {@link InventoryRemove} for item deletion
	 * * {@link InventoryWear} for the construction and equipping of new items (via {@link CharacterAppearanceSetItem})
	 * * {@link InventoryWearItems} for the equipping of pre-constructed items
	 * * {@link InventoryReplaceAppearance} for replacing the entire character appearance with something new
	 */
	readonly Appearance: readonly Item[];
	/**
	 * @private
	 * @see {@link Character.Stage}
	 */
	_Stage: string;
	/** Set or get the current stage, performing a dialog {@link DialogMenu.Reload} if required */
	get Stage(): string;
	set Stage(value: string);
	/**
	 * @private
	 * @see {@link Character.CurrentDialog}
	 */
	_CurrentDialog: string;
	ClickedOption: null | string;
	/** Set or get the current dialog, performing a dialog status update if required (see {@link DialogSetStatus}) */
	get CurrentDialog(): string;
	set CurrentDialog(value: string);
	Dialog: DialogLine[];
	Reputation: Reputation[];
	Skill: Skill[];
	/**
	 * An object mapping expression group names to their respective currently explicitly, manually selected expression (which may thus diverge from the actual currently active expression).
	 *
	 * Setting or deleting an entry will potentially trigger a {@link DialogSelfMenuMapping.Expression} reload unless done so via `setWithoutReload()`/`deleteWithoutReload()` calls.
	 */
	readonly ActiveExpression: (
		Partial<Record<ExpressionGroupName, ExpressionName>>
		& {
			setWithoutReload(key: ExpressionGroupName, value: ExpressionName): void,
			deleteWithoutReload(key: ExpressionGroupName): void,
		}
	);
	/**
	 * Get a copy or set the array of currently enabled poses.
	 * @see {@link PoseMapping} - The underlying record of this property, usage of which is recommended
	 */
	get Pose(): readonly AssetPoseName[];
	set Pose(value: readonly AssetPoseName[]);
	/**
	 * Get a copy or set the array of the last set of manually activated poses.
	 *
	 * Note that these poses are by no means guaranteed to be enabled, as they do not reflect any item-specific automatic pose changes (see {@link Pose}).
	 * @see {@link ActivePoseMapping} - The underlying record of this property, usage of which is recommended
	 */
	get ActivePose(): readonly AssetPoseName[];
	set ActivePose(value: readonly AssetPoseName[]);
	/**
	 * Get a copy or set the array of the last of a subset of all allowed poses.
	 *
	 * Only guaranteed to reflect the total number of allowed poses if, for a given pose category, at least one pose is allowed.
	 * @see {@link ActivePoseMapping} - The underlying record of this property, usage of which is recommended
	 */
	get AllowedActivePose(): readonly AssetPoseName[];
	set AllowedActivePose(value: readonly AssetPoseName[]);
	/**
	 * Get a copy or set the array of something something poses.
	 * @see {@link DrawPoseMapping} - The underlying record of this property, usage of which is recommended
	 */
	get DrawPose(): readonly AssetPoseName[];
	set DrawPose(value: readonly AssetPoseName[]);
	/**
	 * A record mapping pose categories to the currently enabled pose belonging to it.
	 *
	 * @see {@link ItemProperties.SetPose} - The item-/asset-level equivalent of this property
	 */
	PoseMapping: Partial<Record<AssetPoseCategory, AssetPoseName>>;
	/**
	 * A record mapping pose categories to the last manually enabled pose belonging to it.
	 *
	 * Note that these poses are by no means guaranteed to be enabled, as they do not reflect any item-specific automatic pose changes (see {@link PoseMapping}).
	 */
	ActivePoseMapping: Partial<Record<AssetPoseCategory, AssetPoseName>>;
	/**
	 * A record mapping pose categories to all allowed poses belonging to it.
	 *
	 * A value of `null` implies that all poses within the category are allowed.
	 *
	 * @see {@link ItemProperties.AllowActivePose} - The item-/asset-level equivalent of this property
	 */
	AllowedActivePoseMapping: Partial<Record<AssetPoseCategory, AssetPoseName[]>>;
	/**
	 * A record mapping pose categories to something something.
	 */
	DrawPoseMapping: Partial<Record<AssetPoseCategory, AssetPoseName>>;
	Effect: EffectName[];
	Tints: ResolvedTintDefinition[];
	Attribute: AssetAttribute[];
	FocusGroup: AssetItemGroup | null;
	Canvas: HTMLCanvasElement | null;
	CanvasBlink: HTMLCanvasElement | null;
	MustDraw: boolean;
	DrawnAssets: Set<string>;
	BlinkFactor: number;
	AllowItem: boolean;
	/** A record with all asset- and type-specific permission settings */
	PermissionItems: Partial<Record<AssetFullPath, ItemPermissions>>;
	HeightModifier: number;
	MemberNumber?: number;
	AllowedInteractions: AllowedInteractions;
	Ownership: Ownership | null;
	Lovership: Lovership[];
	ExpressionQueue: ExpressionQueueItem[];
	CanTalk: () => boolean;
	CanWalk: () => boolean;
	CanKneel: (minimumStatus?: PoseChangeStatus) => boolean;
	CanInteract: () => boolean;

	/**
	 * Check whether a character can change its own outfit.
	 *
	 * Only usable on Player
	 *
	 * @returns {boolean} - TRUE if changing is possible, FALSE otherwise.
	 */
	CanChangeOwnClothes: () => boolean;

	/**
	 * Check whether a character can change another one's outfit.
	 */
	CanChangeClothesOn: (C: Character) => boolean;
	IsRestrained: () => boolean;
	IsBlind: () => boolean;
	IsEnclose: () => boolean;
	IsChaste: () => boolean;
	IsVulvaChaste: () => boolean;
	IsBreastChaste: () => boolean;
	IsButtChaste: () => boolean;
	IsEgged: () => boolean;
	/**
	 * Whether the character is owned, and who owns it
	 */
	IsOwned: () => "online"|"npc"|"ggts"|"player"|false;
	/** Whether the character is owned by the given character */
	IsOwnedByCharacter: (C: Character) => boolean;
	/** Whether the character is owned by the given character, number form */
	IsOwnedByMemberNumber: (memberNumber: number) => boolean;
	/** Whether the character has completed their ownership trial */
	IsFullyOwned: () => boolean;
	/** The name of this character's owner */
	OwnerName: () => string;
	/** The character's owner number. Might be -1 for non-online characters */
	OwnerNumber: () => number;
	/** Whether the owner of this character (if any) has left any public notes. */
	HasOwnerNotes: () => boolean;
	/** Whether the player owns that character */
	IsOwnedByPlayer: () => boolean;
	IsFullyOwnedByPlayer: () => boolean;
	/** The number of days since the character has been owned (-1 means not owned) */
	OwnedSince: () => number;
	/** Epoch timestamp of ownership start (-1 means not owned) */
	OwnedSinceMs: () => number;
	/** Whether the given character owns the player */
	IsOwner: () => boolean;
	IsKneeling: () => boolean;
	IsStanding: () => boolean;
	IsNaked: () => boolean;
	IsDeaf: () => boolean;
	IsGagged: () => boolean;
	HasNoItem: () => boolean;
	/** Whether the character is in love with the given character */
	IsLoverOfCharacter: (C: Character) => boolean;
	/** Whether the character is in love with the given character, number form */
	IsLoverOfMemberNumber: (memberNumber: number) => boolean;
	/** The character's lover name. NPC-only */
	LoverName: () => string;
	/** Whether the character is in love with the player */
	IsLoverOfPlayer: () => boolean;
	/** Returns the list of member numbers (or names, for NPCs) the character is in love with */
	GetLoversNumbers(MembersOnly: true): number[];
	GetLoversNumbers(MembersOnly: false): (number | string)[];
	GetLoversNumbers(MembersOnly?: boolean): (number | string)[];
	/** Returns the lovership data for the character */
	GetLovership: (MembersOnly?: boolean) => Lovership[];
	HeightRatio: number;
	HasHiddenItems: boolean;
	SavedColors: HSVColor[];
	/**
	 * The cached blind level; use {@link Character.GetBlindLevel} instead.
	 * @private
	 */
	_BlindLevel?: number;
	GetBlindLevel: (eyesOnly?: boolean) => number;
	GetBlurLevel: () => number;
	IsLocked: () => boolean;
	IsMounted: () => boolean;
	IsPlugged: () => boolean;
	IsShackled: () => boolean;
	IsSlow: () => boolean;
	GetSlowLevel: () => number;
	IsMouthBlocked: () => boolean;
	IsMouthOpen: () => boolean;
	IsVulvaFull: () => boolean;
	IsAssFull: () => boolean;
	IsFixedHead: () => boolean;
	GetDeafLevel: () => number;
	CanPickLocks: () => boolean;
	IsEdged: () => boolean;
	IsPlayer: () => this is PlayerCharacter;
	get X(): number;
	get Y(): number;
	set X(X: number);
	set Y(Y: number);
	get Position(): ChatRoomMapPos | null;
	set Position({ X, Y }: ChatRoomMapPos);
	HasMapState(name: ChatRoomMapState): boolean;
	SetMapState(name: ChatRoomMapState, state: boolean): void;
	IsBirthday: () => boolean;
	IsSiblingOfCharacter: (C: Character) => boolean;
	IsFamilyOfPlayer: () => boolean;
	IsInFamilyOfMemberNumber: (MemberNum: number) => boolean;
	IsOnline: () => this is OnlineCharacter;
	IsNpc: () => this is NPCCharacter;
	IsSimple: () => boolean;
	GetDifficulty: () => number;
	IsSuspended: () => boolean;
	IsInverted: () => boolean;
	CanChangeToPose: (Pose: AssetPoseName) => boolean;
	GetClumsiness: () => number;
	HasEffect: (Effect: EffectName) => boolean;
	HasTints: () => boolean;
	GetTints: () => RGBAColor[];
	HasAttribute: (attribute: AssetAttribute) => boolean;
	DrawAppearance: readonly Item[];
	AppearanceLayers?: Mutable<AssetLayer>[];
	AppearanceMasks?: AssetLayer[];
	Hooks: Map<CharacterHook, Map<string, () => void>> | null;
	RegisterHook: (hookName: CharacterHook, hookInstance: string, callback: () => void) => boolean;
	UnregisterHook: (hookName: CharacterHook, hookInstance: string) => boolean;
	RunHooks: (hookName: CharacterHook) => void;
	HeightRatioProportion?: number;
	GetGenders: () => AssetGender[];
	GetPronouns: () => CharacterPronouns;
	/**
	 * The duration a timer lock is allowed to be set to.
	 * null = default value
	 * number = seconds
	 * infinite = unlimited
	 */
	GetLockTimerLimit: () => null | number;
	HasPenis: () => boolean;
	HasVagina: () => boolean;
	IsFlatChested: () => boolean;
	WearingCollar: () => boolean;
	/**
	 * Check if the player is ghosting the given target character (or member number)
	 */
	HasOnGhostlist: (this: PlayerCharacter, target: Character | number) => boolean;
	/**
	 * Check if the player is blacklisting the given target character (or member number)
	 */
	HasOnBlacklist: (target: Character | number) => boolean;
	/**
	 * Check if the player is whitelisting the given target character (or member number)
	 */
	HasOnWhitelist: (target: Character | number) => boolean;
	/**
	 * Check if the player is friend with the given target character (or member number)
	 */
	HasOnFriendlist: (this: PlayerCharacter, target: Character | number) => boolean;
	/**
	 * Check if this character is ghosted by the player
	 */
	IsGhosted: () => boolean;
	/**
	 * Check if this character is blacklisted by the player
	 */
	IsBlacklisted: () => boolean;
	/**
	 * Check if this character is whitelisted by the player
	 */
	IsWhitelisted: () => boolean;
	/**
	 * Check if this character is friended by the player
	 */
	IsFriend: () => boolean;
	/**
	 * List of whitelisted member numbers for the character
	 *
	 * Do not manipulate directly. Use {@link ChatRoomListUpdate}
	 */
	WhiteList: number[];
	/**
	 * List of blacklisted member numbers for the character
	 *
	 * Do not manipulate directly. Use {@link ChatRoomListUpdate}
	 */
	BlackList: number[];

	// Properties created in other places
	ArousalSettings: ArousalSettingsType;
	AppearanceFull?: readonly Item[]; // Private NPCs only
	// Online character properties
	Title?: TitleName;
	LabelColor?: "" | HexColor;
	Creation?: number; // technically never as it is Online-only
	Description?: string; // technically never as it is Online-only
	OnlineSharedSettings?: CharacterOnlineSharedSettings;  // technically never as it is Online-only
	Game?: CharacterGameParameters; // technically never as it is Online-only
	MapData?: ChatRoomMapData;
	RunScripts?: boolean;
	HasScriptedAssets?: boolean;
	Cage?: true;
	Difficulty?: { Level: number }; // technically never as it is Online-only
	ArousalZoom?: boolean;
	FixedImage?: string;
	Rule?: LogRecord[];
	Status?: CharacterOnlineStatus;
	StatusTimer?: number;
	Crafting?: (CraftingItem | null)[];
	LastMapData?: ChatRoomMapData;
	/**
	 * The custom background to use for the current room
	 * Only valid on {@link Player}, see {@link DrawGetCustomBackground}
	 */
	CustomBackground?: string;
}

interface CharacterGameParameters {
	LARP?: GameLARPParameters,
	MagicBattle?: GameMagicBattleParameters,
	GGTS?: GameGGTSParameters,
	Poker?: GamePokerParameters,
	ClubCard?: GameClubCardParameters,
	MagicSchoolFindsAround?: GameMagicSchoolFindsAroundParameters;
	Prison? : GamePrisonParameters;
}

/**
 * The characters online shared settings.
 * @see {@link Character.OnlineSharedSettings}
 */
interface CharacterOnlineSharedSettings {
	AllowFullWardrobeAccess: boolean;
	BlockBodyCosplay: boolean;
	AllowPlayerLeashing: boolean;
	AllowRename: boolean;
	DisablePickingLocksOnSelf: boolean;
	GameVersion?: string;
	ItemsAffectExpressions: boolean;
	ScriptPermissions: ScriptPermissions;
	WheelFortune: string;
	LockTimerLimit: LockTimerLimitName
}

type NicknameStatus = "NicknameTooLong" | "NicknameTooShort" | "NicknameInvalidChars" | "NicknameLocked";

type NPCArchetype =
	/* Pandora NPCs */
	"MemberNew"|"MemberOld"|"Cosplay"|"Mistress"|"Slave"|"Maid"|"Guard"|
	/* Pandora Special */
	"Victim"|"Target"|"Chest"|
	// Misc
	"Dominatrix" | "Nurse" | "Submissive" | /* "Mistress" |*/ "Patient" | /* "Maid" | */ "Maiestas" | "Vincula" | "Amplector" | "Corporis" | "AnimeGirl" | "Bunny" | "Succubus"
	;

/** NPC Character extension */
// FIXME: That one should find its way down to NPCCharacter, but
// there's too many accesses to those properties from Character
// to do so.
interface Character {
	/** NPC type: Slave, Maid, etc. */
	Archetype?: NPCArchetype;
	Love?: number; /** The NPC's love value */
	WillRelease?(): boolean; /** Shop NPC-only: will it release the player when asked */
}

/** NPC-only */
interface NPCCharacter extends Character {
	Archetype?: NPCArchetype;
	Trait?: NPCTrait[];
	Event?: NPCEvent[];
	Affection?: number;
	Domination?: number;
	SavedName?: string;
}

/** Movie Studio */
interface NPCCharacter {
	TrialDone?: boolean;
	CanGetLongDuster?: boolean;
	CanGetForSaleSign?: boolean;
	OweFavor?: boolean;
	KissCount?: number;
	MasturbateCount?: number;
	ClothesTaken?: boolean;
}

/** Sarah */
interface Character {
	OrgasmMeter?: number;
	OrgasmDone?: boolean;
}

/** Private Room & Private Bed */
interface PrivateBedCharacter {
	PrivateBed?: boolean;
	PrivateBedActivityTimer?: number;
	PrivateBedLeft?: number;
	PrivateBedTop?: number;
	PrivateBedMoveTimer?: number;
	PrivateBedAppearance?: string;
}

interface Character extends PrivateBedCharacter {}

type PrivatePunishment = (
	"Cage" | "Bound" | "BoundPet" | "ChastityBra" | "ForceNaked" | "ConfiscateKey" | "ConfiscateCrop" | "ConfiscateWhip"
	| "SleepCage" | "LockOut" | "Cell" | "OwnerLocks" | "Asylum" | "ChastityBelt"
);

interface KidnapCard {
	Move: number;
	Value: number;
}

/** Kidnap minigame */
interface Character {
	KidnapWillpower?: number;
	KidnapMaxWillpower?: number;
	KidnapCard?: KidnapCard[];
	KidnapStat?: [Strength: number, Charisma: number, Initiative: number, number];
}

type KidnapModeType = "Intro" | "SelectItem" | "SelectMove" | "ShowMove" | "UpperHand" | "SuddenDeath" | "End";

type KidnapActivity = "AddGag" | "RemoveGag" | "AddFeet" | "RemoveFeet" | "AddLegs" | "RemoveLegs" | "Tickle" | "Spank" | "Kiss" | "Fondle";

type PandoraPrisonActivity = "Beat" | "Water" | "Transfer" | "Quickie" | "Strip" | "Chastity" | "Tickle" | "ChangeBondage";

/** Pandora NPCs */
interface Character {
	Recruit?: number;
	RecruitOdds?: number;
	RandomOdds?: number;
	QuizLog?: number[];
	QuizFail?: number;
	AllowMove?: boolean;
	DrinkValue?: number;
	TriggerIntro?: boolean;
	FromPandora?: boolean;
	// Pandora Prison
	LastActivity?: PandoraPrisonActivity;
}

/** Magic School */
interface Character {
	House?: "" | MagicSchoolHouse;
}

/** MovieStudio */
interface Character {
	Friendship?: string;
	InterviewCleanCount?: number;
}

/** Slave market */
interface Character {
	ExpectedTraining?: number;
	CurrentTraining?: number;
	TrainingIntensity?: number;
	TrainingCount?: number;
	TrainingCountLow?: number;
	TrainingCountHigh?: number;
	TrainingCountPerfect?: number;
}

interface ExtensionSettings {
	[key: string]: any;
}

type DifficultyLevel =
	| 0 // Roleplay
	| 1 // Regular
	| 2 // Hardcore
	| 3 // Extreme
	;

interface OnlineCharacter extends Character {
	MemberNumber: number;
	Nickname?: string;
	Title: TitleName | undefined;
	LabelColor: HexColor;
	Creation?: number;
	Description: string;
	OnlineSharedSettings: CharacterOnlineSharedSettings;
	Game: CharacterGameParameters;
	AllowedInteractions: AllowedInteractions;
	MapData?: ChatRoomMapData;
	Difficulty: {
		Level: DifficultyLevel;
		LastChange?: number;
	};
	Rule?: LogRecord[];
	Status?: CharacterOnlineStatus;
	StatusTimer?: number;
	LastMapData?: ChatRoomMapData;
	Crafting: (CraftingItem | null)[];
}

interface PlayerCharacter extends OnlineCharacter {
	// All the following are guaranteed to be set on login

	Creation: number;
	// PreferenceInitPlayer() must be updated with defaults, when adding a new setting
	ChatSettings: ChatSettingsType;
	VisualSettings: VisualSettingsType;
	AudioSettings: AudioSettingsType;
	GameplaySettings: GameplaySettingsType;
	ImmersionSettings: ImmersionSettingsType;
	/** The chat room we were previous in. Used for relog room re-creation */
	// TODO: the fact that this is set *might* be used to also fold the "relog" enabled checks
	// If we have a chatroom, then we relog to it. If we don't, then the player didn't have the
	// setting enabled in the first place
	LastChatRoom?: ChatRoomSettings;
	RestrictionSettings: RestrictionSettingsType;
	OnlineSettings: PlayerOnlineSettings;
	GraphicsSettings: GraphicsSettingsType;
	NotificationSettings: NotificationSettingsType;
	OnlineSharedSettings: CharacterOnlineSharedSettings;  // technically never as it is Online-only
	/**
	 * List of ghosted member numbers for the player
	 *
	 * Do not manipulate directly. Use {@link ChatRoomListUpdate}
	 */
	GhostList: number[];
	Log: LogRecord[];
	Wardrobe: (ItemBundle[] | null)[];
	WardrobeCharacterNames: string[];
	SavedExpressions: ({ Group: ExpressionGroupName, CurrentExpression?: ExpressionName }[] | null)[];
	SavedColors: HSVColor[];
	FriendList: number[];
	FriendNames: Map<number, string>;
	SubmissivesList: Set<number>;
	/** @deprecated */
	ChatSearchFilterTerms: never;
	GenderSettings: GenderSettingsType;
	/** The list of items we got confiscated in the Prison */
	ConfiscatedItems: { Group: AssetGroupName, Name: AssetName }[];
	ExtensionSettings: ExtensionSettings;
	ChatSearchSettings: ChatRoomSearchSettings;
	/** Resolved from the account's {@link MapDoodadRef} list at login. */
	RecentlyUsedMapElements: ChatRoomMapDoodad[];
	KeybindingSettings: string;
}

/** A type defining which genders a setting is active for */
interface GenderSetting {
	/** Whether the setting is active for female cases */
	Female: boolean;
	/** Whether the setting is active for male cases */
	Male: boolean;
}

interface GenderSettingsType {
	HideShopItems: GenderSetting;
	AutoJoinSearch: GenderSetting;
	HideTitles: GenderSetting;
}

interface NotificationSettingsType {
	Beeps: NotificationSetting;
	ChatMessage: NotificationSetting & {
		Mention: boolean;
		Normal: boolean;
		Whisper: boolean;
		Activity: boolean;
	};
	ChatJoin: NotificationSetting & {
		Owner: boolean;
		Lovers: boolean;
		Friendlist: boolean;
		Subs: boolean;
	};
	Disconnect: NotificationSetting;
	Larp: NotificationSetting;
	Test: NotificationSetting;
}

interface GraphicsSettingsType {
	Font: GraphicsFontName;
	InvertRoom: boolean;
	DoBlindFlash: boolean;
	AnimationQuality: number;
	StimulationFlash: boolean;
	SmoothZoom: boolean;
	CenterChatrooms: boolean;
	AllowBlur: boolean;
	ShowFPS: boolean;
	ShowFullscreenButton: GraphicsShowFullscreenButton;
	/** 0 means unlimited */
	MaxFPS: number;
	MaxUnfocusedFPS: number;
}

interface RestrictionSettingsType {
	BypassStruggle: boolean;
	SlowImmunity: boolean;
	BypassNPCPunishments: boolean;
	NoSpeechGarble: boolean;
}

interface ImmersionSettingsType {
	StimulationEvents: boolean;
	ReturnToChatRoom: boolean;
	ReturnToChatRoomAdmin: boolean;
	ChatRoomMapLeaveOnExit: boolean;
	SenseDepMessages: boolean;
	ChatRoomMuffle: boolean;
	BlindAdjacent: boolean;
	AllowTints: boolean;
	/**
	 * Whether garbled messages that have a non-garbled variant will be decoded.
	 */
	ShowUngarbledMessages: boolean;
}

interface ChatSettingsType {
	ColorActions: boolean;
	ColorActivities: boolean;
	ColorEmotes: boolean;
	ColorNames: boolean;
	ColorTheme: ChatColorThemeType;
	DisplayTimestamps: boolean;
	EnterLeave: ChatEnterLeaveType;
	FontSize: ChatFontSizeType;
	MemberNumbers: ChatMemberNumbersType;
	MuStylePoses: boolean;
	ShowActivities: boolean;
	ShowAutomaticMessages: boolean;
	ShowBeepChat: boolean;
	ShowChatHelp: boolean;
	ShrinkNonDialogue: boolean;
	WhiteSpace: "" | "Preserve";
	CensoredWordsList: string;
	CensoredWordsLevel: number;
	/** Whether to preserve the chat log when switching rooms */
	PreserveChat: boolean;
	OOCAutoClose: boolean;
	DisableReplies: boolean;
	ShowFriendRequestMessages: boolean;
}

interface GameplaySettingsType {
	SensDepChatLog: ImmersionSensDepName;
	BlindDisableExamine: boolean;
	DisableAutoRemoveLogin: boolean;
	ImmersionLockSetting: boolean;
	EnableSafeword: boolean;
	DisableAutoMaid: boolean;
	OfflineLockedRestrained: boolean;
	/** Show the player nickname or name in the browser tab title */
	ShowNameInTitle: boolean;
}

interface AudioSettingsType {
	Volume: number;
	MusicVolume: number;
	/** Play items sounds in chatrooms */
	PlayItem: boolean;
	/** Play sounds only if the player is involved */
	PlayItemPlayerOnly: boolean;
	Notifications: boolean;
}

interface VisualSettingsType {
	ForceFullHeight: boolean;
	UseCharacterInPreviews: boolean;
	/** Whether the wardrobe screen shows character preview dummies instead of a named outfit button grid. */
	ShowCharactersInWardrobe: boolean;
	/**
	 * Background to use for the MainHall screen
	 * "MainHall" is used if undefined
	 */
	MainHallBackground?: string;
	/**
	 * Background to use for the PrivateRoom screen
	 * "Private" is used if undefined
	 */
	PrivateRoomBackground?: string;
}

type ChatRoomCustomizationType = 0 | 1 | 2 | 3;

/**
 * The player's online settings.
 * @see {@link Player.OnlineSettings}
 */
interface PlayerOnlineSettings {
	AutoBanBlackList: boolean;
	AutoBanGhostList: boolean;
	/**
	 * When true, respond to `/mods remote` hidden queries with your Mod SDK list and a declined reply otherwise
	 * @default true
	 */
	RespondRemoteModListQueries: boolean;
	DisableAnimations: boolean;
	SearchFriendsFirst: boolean;
	SendStatus: boolean;
	ShowStatus: boolean;
	EnableAfkTimer: boolean;
	ShowRoomCustomization: ChatRoomCustomizationType;
	FriendListAutoRefresh: boolean;
	DefaultChatRoomBackground: string;
	LockTimerLimit: LockTimerLimitName
}

/** Pandora Player extension */
type InfiltrationPerks = (
	"Strength" | "Charisma" | "Agility" | "Resilience" | "Endurance" | "Investigation" | "Bribery" | "Negotiation"
	| "Recruiter" | "Forgery" | "Recovery" | "Cartographer" | "Lockpicker" | "Detector"
);

interface PlayerCharacter {
	Infiltration: InfiltrationType;
}

interface InfiltrationType {
	Punishment?: {
		Minutes: number;
		Timer?: number;
		Background: string;
		Difficulty: 0 | 1 | 2 | 3 | 4;
		FightDone?: boolean;
	}
	Perks: "" | `${number}`;
}

/** Kinky Dungeon Player extension */
interface PlayerCharacter {
	KinkyDungeonKeybindings?: any;
	KinkyDungeonExploredLore?: any[];
}

type NPCTraitType =
	| "Dominant" | "Submissive"
	| "Violent" | "Peaceful"
	| "Horny" | "Frigid"
	| "Rude" | "Polite"
	| "Wise" | "Dumb"
	| "Serious" | "Playful";

interface NPCTrait {
	Name: NPCTraitType;
	/** 1 to 100 */
	Value: number;
}

type NPCEventType =
	| "LastInteraction"
	| "Wife"
	| "Fiancee"
	| "Girlfriend"
	| "PrivateRoomEntry"
	// Date at which the player became full owner of the NPC
	| "NPCCollaring"
	// Date at which the player became fully owned by the NPC
	| "PlayerCollaring"
	| "NextGift"
	| "LastGift"
	| "Kidnap"
	| "NextKidnap"
	| "NPCBrainwashing"
	// Date at which the ownership trial as a sub to this NPC ends
	| "EndSubTrial"
	// Date at which the ownership trial as a dom to this NPC ends
	| "EndDomTrial"
	| "NextBed"
	| "NewCloth"
	| "RefusedActivity"
	| "SlaveMarketRent"
	| "AsylumSent"
	| "LastDecay"
;

interface NPCEvent {
	Name: NPCEventType;
	/** timestamp */
	Value: number;
}

//#endregion

//#region Extended items

/**
 * An interface with all available element metadata fields.
 * Note that only a subset of fields are generally used by a given archetype.
 * @see {@link ElementData}
 * @see {@link ExtendedItemDrawData}
 */
interface ElementMetaData {
	/** Whether to draw an element-accompanying image or not */
	drawImage?: boolean,
	/**
	 * The static image path of the to-be drawn image.
	 * A value of `null` either implies that it should not be drawn (per {@link ElementMetaData.drawImage})
	 * or that it's a dynamic image path (_e.g._ modular item modules).
	 */
	imagePath?: null | string,
	/** The name of a supported thumbnail image in \CSS\Styles.css that will show the current position on the slider */
	icon?: ThumbIcon,
	/** Whether an options shows up in the UI. Useful for options that are managed programmatically. */
	hidden?: boolean,
	/**
	 * Gets the element's label, instead of looking up the option's dialog key.
	 * For options named after something that has its own text, such as another asset.
	 */
	label?: () => string,
}

declare namespace ElementMetaData {
	interface Typed { drawImage: boolean, hidden: boolean, imagePath: null | string }
	interface Modular { drawImage: boolean, hidden: boolean, imagePath: null | string, label?: () => string }
	interface Vibrating  { drawImage: false, hidden: false, imagePath: null }
	interface Text {}
	interface VariableHeight { icon: ThumbIcon }
	type NoArch = ElementMetaData;
}

/** @see {@link ElementData} */
type ElementConfigData<MetaData extends ElementMetaData> = {
	/** A 4-tuple with X & Y coordinates, width and height. */
	position?: PartialRectTuple,
} & MetaData;

/**
 * An interface with element coordinates and additional (archetype-specific metadata).
 * @template MetaData A record with (archetype-specific) additional element metadata
 * @see {@link ExtendedItemDrawData}
 */
type ElementData<MetaData extends ElementMetaData> = {
	/** A 4-tuple with X & Y coordinates, width and height. */
	position: RectTuple,
} & MetaData;

/** @see {@link ExtendedItemDrawData} */
interface ExtendedItemConfigDrawData<MetaData extends ElementMetaData> {
	/** An array with two-tuples of X and Y coordinates for the buttons and, optionally, the buttons width and height */
	elementData?: ElementConfigData<MetaData>[],
	/** The number of buttons to be drawn per page */
	itemsPerPage?: number,
}

/** @see {@link ExtendedItemDrawData} */
interface VariableHeightConfigDrawData extends ExtendedItemConfigDrawData<object> {
	elementData: { position: RectTuple, icon: ThumbIcon }[],
}

/** @see {@link ExtendedItemDrawData} */
interface NoArchConfigDrawData extends ExtendedItemConfigDrawData<ElementMetaData> {
	elementData?: ElementData<ElementMetaData>[],
}

/**
 * An interface with element-specific drawing data for a given screen.
 * @template MetaData A record with (archetype-specific) additional element metadata
 */
interface ExtendedItemDrawData<MetaData extends ElementMetaData> extends Required<ExtendedItemConfigDrawData<MetaData>> {
	/** A list of {@link ElementData} interfaces, one for each to-be drawn element (_e.g._ buttons) */
	elementData: ElementData<MetaData>[],
	/** The number of pages */
	pageCount: number,
	/** Whether pagination is required; i.e. if the number of buttons is larger than {@link ExtendedItemDrawData.itemsPerPage} */
	paginate: boolean,
}

type ExtendedItemHeaderCallback<DataType extends ExtendedItemData<any>> = (
	data: DataType,
	C: Character,
	item: Item,
) => string;

/** A record containing various dialog keys used by the extended item screen */
interface ExtendedItemDialog<
	DataType extends ExtendedItemData<any>,
	OptionType extends ExtendedItemOption,
> {
	/** The dialogue prefix for the player prompt that is displayed on each module's menu screen */
	header?: string | ExtendedItemHeaderCallback<DataType>;
	/** The dialogue prefix for the name of each module */
	module?: string;
	/** The dialogue prefix for the name of each option */
	option?: string;
	/** The dialogue prefix that will be used for each of the item's chatroom messages */
	chat?: string | ExtendedItemChatCallback<OptionType>;
	/** The prefix used for dialog keys representing an NPC's reactions to item type changes */
	npc?: string | ExtendedItemNPCCallback<OptionType>;
}


/** A record containing various dialog keys used by the extended item screen */
interface ExtendedItemCapsDialog<
	DataType extends ExtendedItemData<any>,
	OptionType extends ExtendedItemOption,
> {
	/** The dialogue prefix for the player prompt that is displayed on each module's menu screen */
	Header?: string | ExtendedItemHeaderCallback<DataType>;
	/** The dialogue prefix for the name of each module */
	Module?: string;
	/** The dialogue prefix for the name of each option */
	Option?: string;
	/** The dialogue prefix that will be used for each of the item's chatroom messages */
	Chat?: string | ExtendedItemChatCallback<OptionType>;
	/** The prefix used for dialog keys representing an NPC's reactions to item type changes */
	Npc?: string | ExtendedItemNPCCallback<OptionType>;
}

/** Basic callback for extended item script hooks */
type ExtendedItemScriptHookCallback<DataType extends ExtendedItemData<any>, T extends any[], RT=void> = (
	data: DataType,
	originalFunction: null | ((...args: T) => RT),
	...args: T,
) => RT;

type ExtendedItemScriptHookCallbackNoNull<DataType extends ExtendedItemData<any>, T extends any[], RT=void> = (
	data: DataType,
	originalFunction: ((...args: T) => RT),
	...args: T,
) => RT;

/** Basic callback for extended item functions */
type ExtendedItemCallback<T extends any[], RT=void> = (
	...args: T,
) => RT;

/** An interface-based version of {@link ExtendedItemScriptHookCallbacks} with decapitalized keys */
interface ExtendedItemScriptHookStruct<
	DataType extends ExtendedItemData<any>,
	OptionType extends ExtendedItemOption
> {
	init: null | ExtendedItemScriptHookCallbacks.Init<DataType>,
	load: null | ExtendedItemScriptHookCallbacks.Load<DataType>,
	draw: null | ExtendedItemScriptHookCallbacks.Draw<DataType>,
	click: null | ExtendedItemScriptHookCallbacks.Click<DataType>,
	exit: null | ExtendedItemScriptHookCallbacks.Exit<DataType>,
	validate: null | ExtendedItemScriptHookCallbacks.Validate<DataType, OptionType>,
	publishAction: null | ExtendedItemScriptHookCallbacks.PublishAction<DataType, OptionType>,
	setOption: null | ExtendedItemScriptHookCallbacks.SetOption<DataType, OptionType>,
	beforeDraw: null | ExtendedItemScriptHookCallbacks.BeforeDraw<DataType>,
	afterDraw: null | ExtendedItemScriptHookCallbacks.AfterDraw<DataType>,
	scriptDraw: null | ExtendedItemScriptHookCallbacks.ScriptDraw<DataType>,
}

/** An interface-based version of {@link ExtendedItemScriptHookCallbacks} */
interface ExtendedItemCapsScriptHooksStruct<
	DataType extends ExtendedItemData<any>,
	OptionType extends ExtendedItemOption
> {
	/** See {@link ExtendedItemScriptHookCallbacks.Init} */
	Init?: ExtendedItemScriptHookCallbacks.Init<DataType>,
	/** See {@link ExtendedItemScriptHookCallbacks.Load} */
	Load?: ExtendedItemScriptHookCallbacks.Load<DataType>,
	/** See {@link ExtendedItemScriptHookCallbacks.Draw} */
	Draw?: ExtendedItemScriptHookCallbacks.Draw<DataType>,
	/** See {@link ExtendedItemScriptHookCallbacks.Click} */
	Click?: ExtendedItemScriptHookCallbacks.Click<DataType>,
	/** See {@link ExtendedItemScriptHookCallbacks.Exit} */
	Exit?: ExtendedItemScriptHookCallbacks.Exit<DataType>,
	/** See {@link ExtendedItemScriptHookCallbacks.Validate} */
	Validate?: ExtendedItemScriptHookCallbacks.Validate<DataType, OptionType>,
	/** See {@link ExtendedItemScriptHookCallbacks.PublishAction} */
	PublishAction?: ExtendedItemScriptHookCallbacks.PublishAction<DataType, OptionType>,
	/** See {@link ExtendedItemScriptHookCallbacks.SetOption} */
	SetOption?: ExtendedItemScriptHookCallbacks.SetOption<DataType, OptionType>,
	/** See {@link ExtendedItemScriptHookCallbacks.BeforeDraw} */
	BeforeDraw?: ExtendedItemScriptHookCallbacks.BeforeDraw<DataType>,
	/** See {@link ExtendedItemScriptHookCallbacks.AfterDraw} */
	AfterDraw?: ExtendedItemScriptHookCallbacks.AfterDraw<DataType>,
	/** See {@link ExtendedItemScriptHookCallbacks.ScriptDraw} */
	ScriptDraw?: ExtendedItemScriptHookCallbacks.ScriptDraw<DataType>,
}

/** An interface-based version of {@link ExtendedItemCallbacks} with decapitalized keys*/
interface ExtendedItemCallbackStruct<
	OptionType extends ExtendedItemOption
> {
	init: ExtendedItemCallbacks.Init,
	load: ExtendedItemCallbacks.Load,
	draw: ExtendedItemCallbacks.Draw,
	click: ExtendedItemCallbacks.Click,
	exit?: ExtendedItemCallbacks.Exit,
	validate?: ExtendedItemCallbacks.Validate<OptionType>,
	publishAction?: ExtendedItemCallbacks.PublishAction<OptionType>,
	setOption?: ExtendedItemCallbacks.SetOption<OptionType>,
	beforeDraw?: ExtendedItemCallbacks.BeforeDraw,
	afterDraw?: ExtendedItemCallbacks.AfterDraw,
	scriptDraw?: ExtendedItemCallbacks.ScriptDraw,
}

/** Namespace with item-specific functions typically called by extended items. */
declare namespace ExtendedItemCallbacks {
	/**
	 * Callback for extended item `Load` functions.
	 * `Load` functions are responsible for setting up the UI when initially opening the extended item menu.
	 */
	type Load = ExtendedItemCallback<[]>;
	/**
	 * Callback for extended item `Draw` functions.
	 * `Draw` functions are responsible for drawing any UI elements within the extended item menu.
	 */
	type Draw = ExtendedItemCallback<[]>;
	/**
	 * Callback for extended item `Click` functions.
	 * `Click` functions are responsible for managing any mouse clicks within the extended item menu.
	 */
	type Click = ExtendedItemCallback<[]>;
	/**
	 * Callback for extended item `Exit` functions.
	 * `Exit` functions are responsible for cleaning up any UI elements when closing the extended item menu.
	 */
	type Exit = ExtendedItemCallback<[]>;
	/**
	 * Callback for extended item `Validate` functions.
	 * `Validate` functions are responsible for validating any change in an item's properties.
	 * @param C The character that has the item equipped
	 * @param item The item in question
	 * @param newOption The newly selected extended item option
	 * @param previousOption The previously selected extended item option
	 * @param permitExisting - Determines whether the validation should allow the new option and previous option
	 * to be identical. Defaults to false.
	 * @returns A non-empty message string if the item failed validation, or an empty string otherwise
	 */
	type Validate<
		OptionType extends ExtendedItemOption = ExtendedItemOption
	> = ExtendedItemCallback<[C: Character, item: Item, newOption: OptionType, previousOption: OptionType, permitExisting?: boolean], string | null>;
	/**
	 * Callback for extended item `PublishAction` functions.
	 * `PublishAction` functions are responsible for reporting any changes to an item's properties via a chat message.
	 * @param C The character that has the item equipped
	 * @param item The item in question
	 * @param newOption The newly selected extended item option
	 * @param previousOption The previously selected extended item option
	 */
	type PublishAction<
		OptionType extends ExtendedItemOption = ExtendedItemOption
	> = ExtendedItemCallback<[C: Character, item: Item, newOption: OptionType, previousOption: OptionType]>;
	/**
	 * Callback for extended item `Init` functions.
	 * `Init` functions are responsible for setting the initial properties of an extended item.
	 * @param C The character that has the item equipped
	 * @param item The item in question
	 * @param push Whether to push to changes to the server
	 * @param refresh Whether to refresh the character. This should generally be `true`, with custom script hooks being a potential exception.
	 * @param log Whether to log `Init()`-initialized property updates to the console
	 * @returns Whether the items properties were actually updated or not
	 */
	type Init = ExtendedItemCallback<[C: Character, item: Item, push: boolean, refresh: boolean, log?: boolean], boolean>;
	/**
	 * Callback for extended item `SetOption` functions.
	 * @param C The character that has the item equipped
	 * @param item The item in question
	 * @param newOption The newly selected extended item option
	 * @param previousOption The previously selected extended item option
	 * @param push Whether to push to changes to the server
	 * @param refresh Whether to refresh the character. This should generally be `true`, with custom script hooks being a potential exception.
	 */
	type SetOption<
		OptionType extends ExtendedItemOption = ExtendedItemOption
	> = ExtendedItemCallback<[C: Character, item: Item, newOption: OptionType, previousOption: OptionType, push: boolean, refresh: boolean]>;
	/**
	 * Callback for extended item `AfterDraw` functions.
	 * Relevant for assets that define {@link Asset.DynamicAfterDraw}.
	 * @param drawData The dynamic draw data
	 */
	type AfterDraw<
		PersistentData extends AnimationPersistentData = AnimationPersistentData
	> = ExtendedItemCallback<[drawData: DynamicDrawingData<PersistentData>]>;
	/**
	 * Callback for extended item `BeforeDraw` functions.
	 * Relevant for assets that define {@link Asset.DynamicBeforeDraw}.
	 * @param drawData The dynamic draw data
	 * @returns A record with any and all to-be overriden draw data
	 */
	type BeforeDraw<
		PersistentData extends AnimationPersistentData = AnimationPersistentData
	> = ExtendedItemCallback<[drawData: DynamicDrawingData<PersistentData>], DynamicBeforeDrawOverrides | undefined>;
	/**
	 * Callback for extended item `ScriptDraw` functions.
	 * Relevant for assets that define {@link Asset.DynamicScriptDraw}.
	 * @param drawData The dynamic draw data
	 */
	type ScriptDraw<
		PersistentData extends AnimationPersistentData = AnimationPersistentData
	> = ExtendedItemCallback<[drawData: DynamicScriptCallbackData<PersistentData>]>;
}

/**
 * Namespace with item-specific script hooks used for constructing typical extended items functions.
 * @see {@link ExtendedItemCallbacks}
 */
declare namespace ExtendedItemScriptHookCallbacks {
	/**
	 * Callback for extended item `Load` script hooks.
	 * `Load` functions are responsible for setting up the UI when initially opening the extended item menu.
	 * @param data The items extended item data
	 * @param originalFunction The function that is normally called when an archetypical item reaches this point
	 */
	type Load<
		DataType extends ExtendedItemData<any>
	> = ExtendedItemScriptHookCallbackNoNull<DataType, []>;
	/**
	 * Callback for extended item `Draw` script hooks.
	 * `Draw` functions are responsible for drawing any UI elements within the extended item menu.
	 * @param data The items extended item data
	 * @param originalFunction The function that is normally called when an archetypical item reaches this point
	 */
	type Draw<
		DataType extends ExtendedItemData<any>
	> = ExtendedItemScriptHookCallbackNoNull<DataType, []>;
	/**
	 * Callback for extended item `Click` script hooks.
	 * `Click` functions are responsible for managing any mouse clicks within the extended item menu.
	 * @param data The items extended item data
	 * @param originalFunction The function that is normally called when an archetypical item reaches this point
	 */
	type Click<
		DataType extends ExtendedItemData<any>
	> = ExtendedItemScriptHookCallbackNoNull<DataType, []>;
	/**
	 * Callback for extended item `Exit` script hooks.
	 * `Exit` functions are responsible for cleaning up any UI elements when closing the extended item menu.
	 * @param data The items extended item data
	 * @param originalFunction The function (if any) that is normally called when an archetypical item reaches this point
	 */
	type Exit<
		DataType extends ExtendedItemData<any>
	> = ExtendedItemScriptHookCallback<DataType, []>;
	/**
	 * Callback for extended item `Validate` script hooks.
	 * `Validate` functions are responsible for validating any change in an item's properties.
	 * @param data The items extended item data
	 * @param originalFunction The function (if any) that is normally called when an archetypical item reaches this point
	 * @param C The character that has the item equipped
	 * @param item The item in question
	 * @param newOption The newly selected extended item option
	 * @param previousOption The previously selected extended item option
	 * @param permitExisting - Determines whether the validation should allow the new option and previous option
	 * to be identical. Defaults to false.
	 * @returns A non-empty message string if the item failed validation, or an empty string otherwise
	 */
	type Validate<
		DataType extends ExtendedItemData<any>,
		OptionType extends ExtendedItemOption
	> = ExtendedItemScriptHookCallback<DataType, [C: Character, item: Item, newOption: OptionType, previousOption: OptionType, permitExisting?: boolean], string | undefined>;
	/**
	 * Callback for extended item `PublishAction` script hooks.
	 * `PublishAction` functions are responsible for reporting any changes to an item's properties via a chat message.
	 * @param data The items extended item data
	 * @param originalFunction The function (if any) that is normally called when an archetypical item reaches this point
	 * @param C The character that has the item equipped
	 * @param item The item in question
	 * @param newOption The newly selected extended item option
	 * @param previousOption The previously selected extended item option
	 */
	type PublishAction<
		DataType extends ExtendedItemData<any>,
		OptionType extends ExtendedItemOption
	> = ExtendedItemScriptHookCallback<DataType, [C: Character, item: Item, newOption: OptionType, previousOption: OptionType]>;
	/**
	 * Callback for extended item `Init` script hooks.
	 * `Init` functions are responsible for setting the initial properties of an extended item.
	 * @param data The items extended item data
	 * @param originalFunction The function (if any) that is normally called when an archetypical item reaches this point
	 * @param C The character that has the item equipped
	 * @param item The item in question
	 * @param push Whether to push to changes to the server
	 * @param refresh Whether to refresh the character. This should generally be `true`, with custom script hooks being a potential exception.
	 * @param log Whether to log `Init()`-initialized property updates to the console
	 * @returns Whether the items properties were actually updated or not
	 */
	type Init<
		DataType extends ExtendedItemData<any>
	> = ExtendedItemScriptHookCallbackNoNull<DataType, [C: Character, item: Item, push: boolean, refresh: boolean, log?: boolean], boolean>;
	/**
	 * Callback for extended item `SetOption` functions.
	 * @param data The items extended item data
	 * @param originalFunction The function that is normally called when an archetypical item reaches this point
	 * @param C The character that has the item equipped
	 * @param item The item in question
	 * @param newOption The newly selected extended item option
	 * @param previousOption The previously selected extended item option
	 * @param push Whether to push to changes to the server
	 * @param refresh Whether to refresh the character. This should generally be `true`, with custom script hooks being a potential exception.
	 * @returns
	 */
	type SetOption<
		DataType extends ExtendedItemData<any>,
		OptionType extends ExtendedItemOption
	> = ExtendedItemScriptHookCallback<DataType, [C: Character, item: Item, newOption: OptionType, previousOption: OptionType, push: boolean, refresh: boolean]>;
	/**
	 * Callback for extended item `AfterDraw` functions.
	 * Relevant for assets that define {@link Asset.DynamicAfterDraw}.
	 * @param data The items extended item data
	 * @param originalFunction The function (if any) that is normally called when an archetypical item reaches this point
	 * @param drawData The dynamic draw data
	 */
	type AfterDraw<
		DataType extends ExtendedItemData<any>,
		PersistentData extends AnimationPersistentData = AnimationPersistentData
	> = ExtendedItemScriptHookCallback<DataType, [drawData: DynamicDrawingData<PersistentData>]>;
	/**
	 * Callback for extended item `BeforeDraw` functions.
	 * Relevant for assets that define {@link Asset.DynamicBeforeDraw}.
	 * @param data The items extended item data
	 * @param originalFunction The function (if any) that is normally called when an archetypical item reaches this point
	 * @param drawData The dynamic draw data
	 * @returns A record with any and all to-be overriden draw data
	 */
	type BeforeDraw<
		DataType extends ExtendedItemData<any>,
		PersistentData extends AnimationPersistentData = AnimationPersistentData
	> = ExtendedItemScriptHookCallback<DataType, [drawData: DynamicDrawingData<PersistentData>], DynamicBeforeDrawOverrides>;
	/**
	 * Callback for extended item `ScriptDraw` functions.
	 * Relevant for assets that define {@link Asset.DynamicScriptDraw}.
	 * @param data The items extended item data
	 * @param originalFunction The function (if any) that is normally called when an archetypical item reaches this point
	 * @param drawData The dynamic draw data
	 */
	type ScriptDraw<
		DataType extends ExtendedItemData<any>,
		PersistentData extends AnimationPersistentData = AnimationPersistentData
	> = ExtendedItemScriptHookCallback<DataType, [drawData: DynamicScriptCallbackData<PersistentData>]>;
}

/** Union of all (archetype-specific) {@link ExtendedItemData.chatSetting} allowed values. */
type ExtendedItemChatSetting = "default" | TypedItemChatSetting | ModularItemChatSetting;

/**
 * Abstract extended item data interface that all archetypical item data interfaces must implement.
 * Archetypes are free to demand any appropriate subtype for a given property.
 */
interface ExtendedItemData<OptionType extends ExtendedItemOption> {
	/** The archetype of the extended item data */
	archetype: ExtendedArchetype;
	/**
	 * The chat message setting for the item. This can be provided to allow
	 * finer-grained chatroom message keys for the item.
	 * Archetypes must use the `"default"` literal string as default value.
	 */
	chatSetting: ExtendedItemChatSetting;
	/** A record containing various dialog keys used by the extended item screen */
	dialogPrefix: ExtendedItemDialog<any, OptionType>;
	/**
	 * A record containing functions that are run on load, click, draw, exit, and validate, with the original archetype function
	 * and parameters passed on to them. If undefined, these are ignored.
	 * Note that scripthook functions must be loaded before `Female3DCGExtended.js` in `index.html`.
	 */
	scriptHooks: ExtendedItemScriptHookStruct<any, OptionType>;
	/** The asset reference */
	asset: Asset;
	/** A key uniquely identifying the asset */
	key: string;
	/** The common prefix used for all extended item functions associated with the asset */
	functionPrefix: `Inventory${AssetGroupName}${string}`;
	/** The common prefix used for all dynamic asset hook functions for the asset */
	dynamicAssetsFunctionPrefix: `Assets${AssetGroupName}${string}`;
	/** An array of the chat message tags that should be included in the item's chatroom messages. */
	chatTags: CommonChatTags[];
	/** Contains custom dictionary entries in the event that the base ones do not suffice. */
	dictionary: ExtendedItemDictionaryCallback<OptionType>[];
	/**
	 * To-be initialized properties independent of the selected item module(s).
	 * Relevant if there are properties that are (near) exclusively managed by {@link ExtendedItemData.scriptHooks} functions.
	 */
	// FIXME (maybe?): Ban these summation-based numbers as there's no way of knowing what is and isn't already included in their pre-existing sum,
	// meaning they are at great risk of double counting for successive ExtendedItemInit() calls
	baselineProperty: Omit<PropertiesNoArray.Item, "Difficulty" | "HeightModifier">;
	/** The extended item option of the super screen that this archetype was initialized from (if any) */
	parentOption: null | ExtendedItemOption;
	/** An interface with element-specific drawing data for a given screen. */
	drawData: ExtendedItemDrawData<object>;
	/**
	 * A list with extra to-be allowed effect names.
	 * Should only defined when there are effects that are exclusively managed by script hooks and thus cannot be extracted from the normal extended item options.
	 */
	allowEffect: readonly EffectName[];
	/**
	 * The unique name for this (sub)-screen used for the automatic construction of {@link ItemProperties.TypeRecord} keys.
	 * Names *should* be short.
	 *
	 * If not explicitly specified defaults to the name of {@link ExtendedItemData.parentOption}
	 * for sub screens and the name of the archetype in case of the (outer-most) super screen.
	 */
	name: string;
}

interface AssetOverrideHeight {
	Height: number;
	Priority: number;
	HeightRatioProportion?: number;
}

/**
 * The type for OverridePriority in extended items.
 *
 * Either a single number that will cause all of the asset's layer to
 * inherit that priority, or a more precise specifier keyed by layer name.
 */
type AssetLayerOverridePriority = Partial<Record<LayerName, number>> | number;

/**
 * Base properties of extended items derived from their respective {@link Asset} definition.
 *
 * Those are the properties the main game code enforces.
 */
interface AssetDefinitionProperties {
	/**
	 * The difficulty of the item
	 * @see {@link Asset.Difficulty}
	 */
	Difficulty?: number;
	/**
	 * ???
	 * @see {@link Asset.Attribute}
	 */
	Attribute?: AssetAttribute[];

	/**
	 * Override the height of the item
	 * @see {@link Asset.OverrideHeight}
	 */
	OverrideHeight?: AssetOverrideHeight;
	/**
	 * How much the character should be moved up
	 * @see {@link Asset.HeightModifier}
	 */
	HeightModifier?: number;
	/**
	 * The drawing priority of the item
	 * @see {@link Asset.OverridePriority}
	 */
	OverridePriority?: AssetLayerOverridePriority;
	/**
	 * The default color of the item.
	 * Used by extended items that need one of their layers to have a different per-type default color
	 * FIXME: That should be hoisted in the extended config, since it's set by the definition and {@link Item.Color} should be the actual colors used
	 * @see {@link Asset.DefaultColor}
	 */
	DefaultColor?: ItemColor;

	/**
	 * A list of allowed activities
	 * @see {@link Asset.AllowActivity}
	 */
	AllowActivity?: ActivityName[];
	/**
	 * A list of groups allowed activities
	 * @see {@link Asset.AllowActivityOn}
	 */
	AllowActivityOn?: AssetGroupItemName[];

	/**
	 * Items that should be hidden by this item
	 * @see {@link Asset.HideItem}
	 */
	HideItem?: AssetFullName[];
	/**
	 * Items that should not be hidden by this item
	 * @see {@link Asset.HideItemExclude}
	 */
	HideItemExclude?: AssetFullName[];
	/**
	 * Items groups that should be hidden by this item
	 * @see {@link Asset.Hide}
	 */
	Hide?: AssetGroupName[];

	/**
	 * The groups that this item blocks
	 * @see {@link Asset.Block}
	 */
	Block?: AssetGroupItemName[];

	/**
	 * Effects that are applied by this item
	 * @see {@link Asset.Effect}
	 */
	Effect?: EffectName[];

	/**
	 * A list of custom tints
	 * @see {@link Asset.Tint}
	 */
	Tint?: TintDefinition[];

	// Pose-related properties

	/**
	 * A list of poses that should forcefully be set
	 * @see {@link Asset.SetPose}
	 */
	SetPose?: AssetPoseName[];
	/**
	 * A list of poses
	 * @see {@link Asset.AllowActivePose}
	 */
	AllowActivePose?: AssetPoseName[];

	/**
	 * Whether an item can be unlocked by the player even if they're restrained
	 * @see {@link Asset.SelfUnlock}
	 */
	SelfUnlock?: boolean;

	/**
	 * The timer for after how long until a lock should be removed.
	 * @see {@link Asset.RemoveTimer}
	 */
	RemoveTimer?: number;

	/**
	 * The asset's draw opacity
	 * @see {@link Asset.Opacity}
	 */
	Opacity?: number | number[];

	/**
	 * A custom background for this option that overrides the default
	 *
	 * `undefined` means allow any other value. `null` means disable (swallowing any other value),
	 * `''` means solid black, and a string is any background from Backgrounds/.
	 *
	 * @see {@link Asset.CustomBlindBackground}
	 */
	CustomBlindBackground?: string;

	/**
	 * A list of fetishes affected by the item
	 * @see {@link Asset.Fetish}
	 */
	Fetish?: FetishName[];
}

/** A concatenation of a single {@link TypeRecord} key/value pair. */
type PartialType = `${string}${number}`;

/**
 * A record mapping extended item data/module names (see {@link ExtendedItemData.Name} and {@link ModularItemModule.Key}) to option indices.
 * @see {@link PartialType} A concatenation of a single `TypeRecord` key/value pair.
 */
type TypeRecord = Record<string, number>;

/**
 * Properties for Expression Queue item
 */

interface ExpressionQueueItem {
	Time: number;
	Group: ExpressionGroupName;
	Expression: ExpressionName;
}

type VoiceTriggerType =
	| "Increase" | "Decrease" | "Disable"
	| "Inflate" | "Deflate" | "Empty"
	| "Shock"
;

/**
 * Base properties for extended items
 *
 * Those are the properties the main game code enforces.
 */
interface ItemPropertiesBase {
	/** A record mapping screen names to option indices. */
	TypeRecord?: TypeRecord;

	/** A facial expression */
	Expression?: ExpressionName;

	// Vibratory-related properties

	/** The vibrator mode */
	Mode?: VibratorMode;
	/** The vibrator intensity */
	Intensity?: VibratorIntensity;
	/** The vibrator's state; only relevant for advanced vibrator modes */
	State?: VibratorModeState;

	/** Transformation properties */
	TranslationX?: number;
	TranslationY?: number;

	/** Scale is currently limited from 0.01 to 3.00 (3 times the size) */
	ScaleX?: number;
	ScaleY?: number;

	/** Rotation is in degrees from -180 to 180 */
	Rotation?: number;
}

/**
 * Custom properties for extended items
 *
 * Those are properties that are asset-specific, so the handling might be done
 * per-item.
 */
interface ItemPropertiesCustom {

	//#region Lock properties

	/** Asset name of the lock */
	LockedBy?: AssetLockType;
	/**
	 * The member number of the person that applied the lock.
	 * If set to a positive number, LockMemberName is the name of the character that added the lock.
	 * Otherwise it's either -1 and the name of an NPC, or null and a message.
	 */
	LockMemberNumber?: number;
	/** The member name of the person that applied the lock */
	LockMemberName?: string;
	/** A short message describing where the lock comes from. Only used by the Nursery and KD */
	LockMessage?: string;
	/** `/^[A-Z]{1,8}$/`, Used by `PasswordPadlock`, `SafewordPadlock` and `TimerPasswordPadlock` lock */
	Password?: string;
	/** Comma separated numbers */
	LockPickSeed?: string;
	/** `/^[0-9]{4}$/`, Used by `CombinationPadlock` lock */
	CombinationNumber?: string;
	/** Comma separated numbers; used by `HighSecurityPadlock` */
	MemberNumberListKeys?: string;
	/** Used by `PasswordPadlock`, `SafewordPadlock` and `TimerPasswordPadlock` locks */
	Hint?: string;
	/** Used by `PasswordPadlock`, `SafewordPadlock` and `TimerPasswordPadlock` locks; if the lock has been set with password */
	LockSet?: boolean;
	/** Whether to remove item on timer lock unlock; used by `LoversTimerPadlock`, `MistressTimerPadlock`, `OwnerTimerPadlock`, `TimerPadlock`, `TimerPasswordPadlock` */
	RemoveItem?: boolean;
	/** Only for `PasswordPadlock` */
	RemoveOnUnlock?: boolean;
	/** Whether time is shown or "Unknown time left"; used by `LoversTimerPadlock`, `MistressTimerPadlock`, `OwnerTimerPadlock`, `TimerPasswordPadlock` */
	ShowTimer?: boolean;
	/** Enable input; used by `LoversTimerPadlock`, `MistressTimerPadlock`, `OwnerTimerPadlock`, `TimerPasswordPadlock` */
	EnableRandomInput?: boolean;
	/** List of people who publicly modified time on lock; used by `LoversTimerPadlock`, `MistressTimerPadlock`, `OwnerTimerPadlock`, `TimerPasswordPadlock` */
	MemberNumberList?: number[];

	//#endregion

	/** The inflation level of inflatable items */
	InflateLevel?: 0 | 1 | 2 | 3 | 4;

	/** The suction level of items with a suction effect */
	SuctionLevel?: 0 | 1 | 2 | 3 | 4;

	/** 1st line of text for user-entered text data */
	Text?: string;
	/** 2nd line of text for user-entered text data */
	Text2?: string;
	/** 3rd line of text for user-entered text data */
	Text3?: string;

	/** Whether the item blocks access to the butt */
	LockButt?: boolean;

	// #region Futuristic Set open permissions

	/** Whether all players can use futuristic head devices */
	OpenPermission?: boolean;
	/** Whether all players can use futuristic arm devices */
	OpenPermissionArm?: boolean;
	/** Whether all players can use futuristic leg devices */
	OpenPermissionLeg?: boolean;
	/** Whether all players can use futuristic chastity devices */
	OpenPermissionChastity?: boolean;
	/** Whether the usage of remotes is blocked */
	BlockRemotes?: boolean;

	// #endregion

	/** The futuristic bra's heart rate value */
	HeartRate?: number;

	// #region Futuristic gag & panel gag settings */

	/** The item's auto-punishment sensitivity */
	AutoPunish?: 0 | 1 | 2 | 3;
	/** The remaining time for the gag's auto-inflation */
	AutoPunishUndoTime?: number;
	/** The default time for the gag's auto-inflation */
	AutoPunishUndoTimeSetting?: 120000 | 300000 | 900000 | 3600000 | 72000000;
	/** The gag module-index prior to triggering auto-inflation */
	OriginalSetting?: 0 | 1 | 2 | 3;
	/** Whether gag's blinking light is on or off */
	BlinkState?: boolean;

	// #endregion

	// #region Futuristic chastity settings

	/** Whether attempting to remove the belt should result in punishment */
	PunishStruggle?: boolean;
	/** Whether attempting to remove an item in general should result in punishment */
	PunishStruggleOther?: boolean;
	/** Whether orgasms should result in punishment */
	PunishOrgasm?: boolean;
	/** Whether standing up should result in punishment */
	PunishStandup?: boolean;
	/** Whether performing activities should result in punishment */
	PunishActivity?: boolean;
	/** The punishment for talking; represents an index of {@link FuturisticTrainingBeltSpeechPunishments} */
	PunishSpeech?: 0 | 1 | 2 | 3;
	/** The punishment for not speaking a required word; represents an index of {@link FuturisticTrainingBeltSpeechPunishments} */
	PunishRequiredSpeech?: 0 | 1 | 2 | 3;
	/** A string with comma-separated required words */
	PunishRequiredSpeechWord?: string;
	/** The punishment for speaking a prohibited word; represents an index of {@link FuturisticTrainingBeltSpeechPunishments} */
	PunishProhibitedSpeech?: 0 | 1 | 2 | 3;
	/** A string with comma-separated prohibited words */
	PunishProhibitedSpeechWords?: string;
	/** Internal cooldown timer for automatic shocks */
	NextShockTime?: number;
	/** The mode of the belts vibrator; represents an index of {@link FuturisticTrainingBeltModes} */
	PublicModeCurrent?: 0 | 1 | 2 | 3 | 4 | 5 | 6;
	/** An integer denoting who can access the belt; represents an index of {@link FuturisticTrainingBeltPermissions} */
	PublicModePermission?: 0 | 1 | 2;

	// #endregion

	/** A comma-separated string with the futuristic vibrator's trigger words */
	TriggerValues?: string;
	/** A string denoting who has permission to use the vibrator's trigger words */
	AccessMode?: ItemVulvaFuturisticVibratorAccessMode;

	/** How intense the shock should be */
	ShockLevel?: 0 | 1 | 2;

	/** The number of inserted beads */
	InsertedBeads?: 1 | 2 | 3 | 4 | 5;

	/** Whether the item displays a chat message to all other people in the room */
	ShowText?: boolean;

	/** Number of times the item was triggered; often used by shock collars */
	TriggerCount?: number;

	/** Modular Belt: Number of times the wearer had orgasm;*/
	OrgasmCount?: number;

	/** Modular Belt: Number of times the wearer had ruined orgasm;*/
	RuinedOrgasmCount?: number;

	/** Modular Belt: Amount of time since the item is being worn;*/
	TimeWorn?: number;

	/** Modular Belt: Amount of time since last detected orgasm;*/
	TimeSinceLastOrgasm?: number;

	/** Number of times the suitcase got cracked */
	Iterations?: number;

	/** Allows reverting back to these properties on exiting an extended menu */
	Revert?: boolean;

	/** Whether the kennel door is open */
	Door?: boolean;
	/** Whether the kennel has padding */
	Padding?: boolean;

	/** Only available as overrides on the script item */
	UnHide?: AssetGroupName[];

	/** Lucky Wheel: the section labels */
	Texts?: string[];

	/** Lucky Wheel: the angle the wheel should spin to */
	TargetAngle?: number;

	/** PortalLink: Used to link a remote to its target asset. */
	PortalLinkCode?: string;

	/**
	 * Override the top-position of a layer. A value of {@link AssetOverride} will be override the _relative_ position of each and every layer individually.
	 * @deprecated Superseded by {@link ItemProperties.TranslationY} and {@link ItemProperties.LayerTranslationY}
	 */
	DrawingTop?: TopLeft.ItemData;

	/**
	 * Override the left-position of a layer. A value of {@link AssetOverride} will be override the _relative_ position of each and every layer individually.
	 * @deprecated Superseded by {@link ItemProperties.TranslationX} and {@link ItemProperties.LayerTranslationX}
	 */
	DrawingLeft?: TopLeft.ItemData;

	// #region Techno Chastity Cage settings */

	/** Time when autoshrink will happen */
	NextShrinkTime?: number;
	/** Time when last shrink warning happened */
	LastShrinkWarningTime?: number;
	/** Time before next warning or shrinkage will happen again */
	ShrinkCooldown?: number;
	/** A boolean to whether show messages related to shrink or warning */
	ShowShrinkText?: boolean;
	/** A threshold passing which going to trigger auto shrink/warning */
	ArousalLvl?: ItemVulvaChastityCageExcitementLevel;

	// #endregion

	/** Unused within {@link ItemProperties}; see {@link ItemPropertiesMinimized} */
	IsLeashed?: undefined;
}

interface ItemProperties extends ItemPropertiesBase, AssetDefinitionProperties, ItemPropertiesCustom {
	LayerTranslationX?: Partial<Record<LayerName, number>>;
	/** Translation Y */
	LayerTranslationY?: Partial<Record<LayerName, number>>;
	/** Scale X */
	LayerScaleX?: Partial<Record<LayerName, number>>;
	/** Scale Y */
	LayerScaleY?: Partial<Record<LayerName, number>>;
	/** Rotation */
	LayerRotation?: Partial<Record<LayerName, number>>;
}

/** Properties in {@link ItemPropertiesMinimized} with a minimization format distinct from their representation {@link ItemProperties} */
type ItemPropertiesCompressedKeys = Extract<keyof ItemProperties,
	"LayerRotation"
	| "LayerTranslationX"
	| "LayerTranslationY"
	| "LayerScaleX"
	| "LayerScaleY"
	| "OverridePriority"
	| "IsLeashed"
>;

/** Minimization format for {@link ItemProperties} */
interface ItemPropertiesMinimized extends Omit<ItemProperties, ItemPropertiesCompressedKeys> {
	/** Corresponds to the `"IsLeashed"` effect in {@link EffectName} */
	IsLeashed?: boolean;
	LayerRotation?: string;
	LayerTranslationX?: string;
	LayerTranslationY?: string;
	LayerScaleX?: string;
	LayerScaleY?: string;
	OverridePriority?: number | string;
}

/** Base type for unparsed extended item properties */
interface ItemPropertiesConfig extends Omit<ItemProperties, "DrawingTop" | "DrawingLeft"> {
	/** Override the top-position of a layer. A value of {@link AssetOverride} will be override the _relative_ position of each and every layer individually. */
	DrawingTop?: TopLeft.ItemDefinition;

	/** Override the left-position of a layer. A value of {@link AssetOverride} will be override the _relative_ position of each and every layer individually. */
	DrawingLeft?: TopLeft.ItemDefinition;
}

/** All item/asset/group properties with all array-based values removed */
declare namespace PropertiesNoArray {
	/** All {@link ItemProperties} properties with array-based values removed */
	type Item = { [k in keyof ItemProperties as NonNullable<ItemProperties[k]> extends readonly any[] ? never : k]: ItemProperties[k] };
	/** All {@link Asset} properties with array-based values removed */
	// eslint-disable-next-line @typescript-eslint/no-shadow
	type Asset = { [k in keyof globalThis.Asset as NonNullable<globalThis.Asset[k]> extends readonly any[] ? never : k]: globalThis.Asset[k] };
	/** All {@link Group} properties with array-based values removed */
	type Group = { [k in keyof AssetGroup as NonNullable<AssetGroup[k]> extends readonly any[] ? never : k]: AssetGroup[k] };
}
type PropertiesNoArray = PropertiesNoArray.Item & PropertiesNoArray.Asset & PropertiesNoArray.Group;

/** All item/asset/group properties with array-based values */
declare namespace PropertiesArray {
	/** All {@link ItemProperties} properties with array-based values */
	type Item = { [k in keyof ItemProperties as NonNullable<ItemProperties[k]> extends readonly any[] ? k : never]: ItemProperties[k] };
	/** All {@link Asset} properties with array-based values */
	// eslint-disable-next-line @typescript-eslint/no-shadow
	type Asset = { [k in keyof globalThis.Asset as NonNullable<globalThis.Asset[k]> extends readonly any[] ? k : never]: globalThis.Asset[k] };
	/** All {@link Group} properties with array-based values */
	type Group = { [k in keyof AssetGroup as NonNullable<AssetGroup[k]> extends readonly any[] ? k : never]: AssetGroup[k] };
}
type PropertiesArray = PropertiesArray.Item & PropertiesArray.Asset & PropertiesArray.Group;

/**
 * All item/asset/group properties with record-based values.
 * This includes a number of somewhat unexpected values as arrays are treated as a record subtype.
 */
declare namespace PropertiesRecord {
	/** All {@link ItemProperties} properties with record-based values. */
	type Item = { [k in keyof ItemProperties as NonNullable<ItemProperties[k]> extends Record<string, any> ? k : never]: ItemProperties[k] };
	/** All {@link Asset} properties with record-based values. */
	// eslint-disable-next-line @typescript-eslint/no-shadow
	type Asset = { [k in keyof globalThis.Asset as NonNullable<globalThis.Asset[k]> extends Record<string, any> ? k : never]: globalThis.Asset[k] };
	/** All {@link Group} properties with record-based values. */
	type Group = { [k in keyof AssetGroup as NonNullable<AssetGroup[k]> extends Record<string, any> ? k : never]: AssetGroup[k] };
}
type PropertiesRecord = PropertiesRecord.Item & PropertiesRecord.Asset & PropertiesRecord.Group;

//#endregion

/**
 * An object containing modular item configuration for an asset. Contains all of the necessary information for the
 * item's load, draw & click handlers.
 */
interface ModularItemData extends ExtendedItemData<ModularItemOption> {
	archetype: "modular";
	/**
	 * The item's chatroom message setting. Determines the level of
	 * granularity for chatroom messages when the item's module values change.
	 */
	chatSetting: ModularItemChatSetting;
	/** The total number of types permitted by the item */
	typeCount: number;
	/** A record containing various dialog keys used by the extended item screen */
	dialogPrefix: {
		/** The dialogue prefix for the player prompt that is displayed on each module's menu screen */
		header: string | ExtendedItemHeaderCallback<ModularItemData>;
		/** The dialogue prefix for the name of each module */
		module: string;
		/** The dialogue prefix for the name of each option */
		option: string;
		/** The dialogue prefix that will be used for each of the item's chatroom messages */
		chat: string | ExtendedItemChatCallback<ModularItemOption>;
	};
	/** The module definitions for the modular item */
	modules: ModularItemModule[];
	/** Name of currently active module */
	currentModule: string;
	/** A lookup for the current page in the extended item menu for each of the item's modules */
	pages: Record<string, number>;
	/** A lookup for the draw data for each of the item's modules */
	drawData: ExtendedItemDrawData<ElementMetaData.Modular>;
	/** A lookup for the draw functions for each of the item's modules */
	drawFunctions: Record<string, () => void>;
	/** A lookup for the click functions for each of the item's modules */
	clickFunctions: Record<string, () => void>;
	/**
	 * A record containing functions that are run on load, click, draw, exit, and validate, with the original archetype function
	 * and parameters passed on to them. If undefined, these are ignored.
	 * Note that scripthook functions must be loaded before `Female3DCGExtended.js` in `index.html`.
	 */
	scriptHooks: ExtendedItemScriptHookStruct<ModularItemData, ModularItemOption>;
	parentOption: null;
}

/**
 * A 3-tuple containing data for drawing a button in a modular item screen. A button definition takes the
 * format:
 * ```
 * [moduleOrOption, currentOption, prefix]
 * ```
 * The moduleOrOption is the to be drawn item module or option.
 * The currentOption is currently active option within the relevant module.
 * The prefix is the dialog prefix for the buttons text.
 */
type ModularItemButtonDefinition = [
	moduleOrOption: ModularItemOption | ModularItemModule,
	currentOption: ModularItemOption,
	prefix: string,
];

//#endregion

//#region Typed Items

/**
 * An object containing typed item configuration for an asset. Contains all of the necessary information for the item's
 * load, draw & click handlers.
 */
interface TypedItemData extends ExtendedItemData<TypedItemOption> {
	archetype: "typed";
	drawData: ExtendedItemDrawData<ElementMetaData.Typed>;
	/** The list of extended item options available for the item */
	options: TypedItemOption[];
	/** A record containing various dialog keys used by the extended item screen */
	dialogPrefix: {
		/** The dialog key for the item's load text (usually a prompt to select the type) */
		header: string | ExtendedItemHeaderCallback<TypedItemData>;
		/** The prefix used for dialog keys representing the display names of the item's types */
		option: string;
		/** The prefix used for dialog keys representing the item's chatroom messages when its type is changed */
		chat: string | ExtendedItemChatCallback<TypedItemOption>;
		/** The prefix used for dialog keys representing an NPC's reactions to item type changes */
		npc: string | ExtendedItemNPCCallback<TypedItemOption>;
	};
	/**
	 * The chat message setting for the item. This can be provided to allow
	 * finer-grained chatroom message keys for the item. Defaults to {@link TypedItemChatSetting.TO_ONLY}
	 */
	chatSetting: TypedItemChatSetting;
	/**
	 * A record containing functions that are run on load, click, draw, exit, validate and publishaction,
	 * with the original archetype function and parameters passed on to them. If undefined, these are ignored.
	 * Note that scripthook functions must be loaded before `Female3DCGExtended.js` in `index.html`.
	 */
	scriptHooks: ExtendedItemScriptHookStruct<TypedItemData, TypedItemOption>;
	parentOption: null;
}

//#region Validation

/**
 * A parameter object containing information used to validate and sanitize character appearance update diffs. An
 * appearance update has a source character (the player that sent the update) and a target character (the character
 * being updated). What is allowed in an update varies depending on the status of the target character in relation to
 * the source character (i.e. whether they are the target's lover/owner, or the target themselves, and also whether or
 * not they have been whitelisted by the target).
 */
interface AppearanceUpdateParameters {
	/** The character whose appearance is being updated */
	C: Character;
	/** Whether or not the source player is the same as the target player */
	fromSelf: boolean;
	/**
	 * Whether or not the source player has permissions to use owner-only items (i.e. they are either the target
	 * themselves, or the target's owner)
	 */
	fromOwner: boolean;
	/**
	 * Whether or not the source player has permissions to use lover-only items (i.e. they are the target themselves,
	 * one of the target's lovers, or the target's owner, provided the target's lover rules permit their owner using
	 * lover-only items)
	 */
	fromLover: boolean;
	/**
	 * Whether or not the source player has permissions to use family-only items (in same BDSM family)
	 */
	fromFamily: boolean;
	/** The script permission levels that the source player has with respect to the receiver */
	permissions: ScriptPermissionLevel[];
	/** The member number of the source player */
	sourceMemberNumber: number;
}

type PartialNull<T> = { [P in keyof T]?: T[P] | null; }

/**
 * A map containing appearance item diffs, keyed according to the item group. Used to compare and validate before/after
 * for appearance items.
 */
type AppearanceDiffMap = Partial<Record<AssetGroupName, [before: Item | null, after: Item | null]>>;

/**
 * A wrapper object containing the results of a diff resolution. This includes the final item that the diff resolved to
 * (or null if the diff resulted in no item, for example in the case of item removal), along with a valid flag which
 * indicates whether or not the diff was fully valid or not.
 */
interface ItemDiffResolution {
	/**
	 * The resulting item after resolution of the item diff, or null if the diff resulted in no item being equipped in
	 * the given group
	 */
	item: Item | null;
	/**
	 * Whether or not the diff was fully valid. In most cases, an invalid diff will result in the whole appearance
	 * update being rolled back, but in some cases the change will be accepted, but some properties may be modified to
	 * keep the resulting item valid - in both situations, the valid flag will be returned as false, indicating that a
	 * remedial appearance update should be made by the target player.
	 */
	valid: boolean;
}

/**
 * A wrapper object containing the results of an appearance validation. Contains a sanitized appearance array and a
 * valid flag which indicates whether or not the appearance was fully valid or not.
 */
interface AppearanceValidationWrapper {
	/** The resulting appearance after validation */
	appearance: Item[];
	/**
	 * Whether or not the appearance was valid. A value of false indicates that the appearance has been modified, and a
	 * remedial appearance update should be made by the target player.
	 */
	valid: boolean;
}

//#endregion

//#region Vibrating items

interface VibratingItemData extends ExtendedItemData<VibratingItemOption> {
	archetype: "vibrating";
	drawData: ExtendedItemDrawData<ElementMetaData.Vibrating>;
	/** The list of extended item options available for the item */
	options: VibratingItemOption[];
	/** The list with all groups of extended item options available for the item */
	modeSet: VibratorModeSet[];
	/** A record containing various dialog keys used by the extended item screen */
	dialogPrefix: {
		/** The dialog key for the item's load text (usually a prompt to select the type) */
		header: string | ExtendedItemHeaderCallback<VibratingItemData>;
		/** The dialogue prefix for the name of each option */
		option: string;
		/** The prefix used for dialog keys representing the item's chatroom messages when its type is changed */
		chat: string | ExtendedItemChatCallback<VibratingItemOption>;
	};
	/**
	 * A record containing functions that are run on load, click, draw, exit, and validate, with the original archetype function
	 * and parameters passed on to them. If undefined, these are ignored.
	 * Note that scripthook functions must be loaded before `Female3DCGExtended.js` in `index.html`.
	 */
	scriptHooks: ExtendedItemScriptHookStruct<VibratingItemData, VibratingItemOption>;
	chatSetting: "default";
}

/**
 * A wrapper object defining a vibrator state and intensity
 */
interface StateAndIntensity {
	/** The vibrator state */
	State: VibratorModeState;
	/** The vibrator intensity */
	Intensity: VibratorIntensity;
}

//#endregion

//#region Variable Height items

/** The function that handles applying the height setting to the character */
type VariableHeightGetHeightCallback = (
	property: ItemProperties,
) => number | null;

/** The function that handles finding the current variable height setting */
type VariableHeightSetHeightCallback = (
	property: ItemProperties,
	height: number,
	maxHeight: number,
	minHeight: number,
) => void;

/**
 * An object containing typed item configuration for an asset. Contains all of the necessary information for the item's
 * load, draw & click handlers.
 */
interface VariableHeightData extends ExtendedItemData<VariableHeightOption> {
	archetype: "variableheight";
	/** The highest Y co-ordinate that can be set  */
	maxHeight: number;
	/** The lowest Y co-ordinate that can be set  */
	minHeight: number;
	/** A record containing various dialog keys used by the extended item screen */
	dialogPrefix: {
		/** The dialog key for the item's load text (usually a prompt to select the type) */
		header: string | ExtendedItemHeaderCallback<VariableHeightData>,
		/** The prefix used for dialog keys representing the item's chatroom messages when its type is changed */
		chat: string | ExtendedItemChatCallback<VariableHeightOption>;
		/** The dialogue prefix for the name of each option */
		option: string;
	};
	scriptHooks: ExtendedItemScriptHookStruct<VariableHeightData, VariableHeightOption>;
	/** The function that handles finding the current variable height setting */
	getHeight: VariableHeightGetHeightCallback;
	/** The function that handles applying the height setting to the character */
	setHeight: VariableHeightSetHeightCallback;
	chatSetting: "default";
	drawData: ExtendedItemDrawData<ElementMetaData.VariableHeight>;
}

//#endregion

// #region TextItem

interface TextItemData extends ExtendedItemData<TextItemOption> {
	archetype: "text";
	/** A record with the maximum length for each text-based properties with an input field. */
	maxLength: TextItemRecord<number>;
	/** A record containing various dialog keys used by the extended item screen */
	dialogPrefix: {
		/** The dialog key for the item's load text (usually a prompt to select the type) */
		header: string | ExtendedItemHeaderCallback<TextItemData>,
		/** The prefix used for dialog keys representing the item's chatroom messages when its type is changed */
		chat: string | ExtendedItemChatCallback<TextItemOption>;
	};
	scriptHooks: ExtendedItemScriptHookStruct<TextItemData, TextItemOption>;
	chatSetting: "default";
	baselineProperty: PropertiesNoArray.Item;
	eventListeners: TextItemRecord<TextItemEventListener>;
	drawData: ExtendedItemDrawData<ElementMetaData.Text>;
	pushOnPublish: boolean;
	textNames: TextItemNames[];
	/**
	 * The font used for dynamically drawing text.
	 * Requires {@link AssetDefinition.DynamicAfterDraw} to be set.
	 */
	font?: string;
}

/** Property keys of {@link ItemProperties} with text input fields */
type TextItemNames = Extract<keyof ItemProperties, "Text" | "Text2" | "Text3">;

type TextItemRecord<T> = Partial<Record<TextItemNames, T>>;

/**
 * A callback signature for handling (throttled) text changes.
 * @param C - The character being modified
 * @param item - The item being modified
 * @param name - The property wherein the updated text should be stored
 * @param text - The new text to be assigned to the item
 */
type TextItemEventListener = (
	C: Character,
	item: Item,
	name: TextItemNames,
	text: string,
) => void;

// #endregion

// #region noarch

interface NoArchItemData extends ExtendedItemData<NoArchItemOption> {
	archetype: "noarch";
	scriptHooks: ExtendedItemScriptHookStruct<NoArchItemData, NoArchItemOption>;
	chatSetting: "default";
	baselineProperty: ItemProperties;
	drawData: ExtendedItemDrawData<ElementMetaData.NoArch>;
	dialogPrefix: {
		/** The dialog key for the item's load text (usually a prompt to select the type) */
		header?: string | ExtendedItemHeaderCallback<NoArchItemData>;
		/** The prefix used for dialog keys representing the display names of the item's types */
		option?: string;
		/** The prefix used for dialog keys representing the item's chatroom messages when its type is changed */
		chat?: string | ExtendedItemChatCallback<NoArchItemOption>;
	}
}

// #endregion

/** Take a type and convert all of its properties into `unknown` */
type Unknown<T> = { [k in keyof T]: unknown };

/** Make all specified keys in the type optional */
type Optional<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;

/** Make all specified keys in the type non-optional */
type Mandatory<T, K extends keyof T> = Omit<T, K> & Required<Pick<T, K>>;

/** The {@link Window} type with all non-function values removed (though they may still be optional) */
type WindowFunctions = { [k in keyof Window as NonNullable<Window[k]> extends AnyFunction ? k : never]: Window[k] };

// #region Struggle Minigame

type StruggleKnownMinigames = "Strength" | "Flexibility" | "Dexterity" | "Loosen" | "LockPick";

interface StruggleEventTypes {
	Click: null;
	MouseDown: PointerEvent;
	KeyDown: KeyboardEvent;
}

type StruggleEventListener = (
	...args: {
		[K in keyof StruggleEventTypes]: [EventType: K, event: StruggleEventTypes[K]]
	}[keyof StruggleEventTypes]
) => boolean;

interface StruggleMinigame {
	Setup: (C: Character, PrevItem: Item | null, NextItem: Item | null) => void;
	Draw: (C: Character) => void;
	HandleEvent?: StruggleEventListener;
	DisablingCraftedProperty?: CraftingPropertyType;
}

type StruggleCompletionData = {
	Progress: number;
	Skill: number;
	Attempts: number;
	Interrupted: boolean;
	Auto?: boolean;
} & ({ PrevItem: Item; NextItem: DialogInventoryItem; } | { PrevItem: null; NextItem: DialogInventoryItem; } | { PrevItem: Item; NextItem: null; })

type StruggleCompletionCallback = (character: Character, game: StruggleKnownMinigames, data: StruggleCompletionData) => void;

interface StruggleOnlineData {
	Timer: number;
	Start: number;
	LastRun: number;
	Progress: number;
	Difficulty: number;
	AllowLoosen: boolean;
	LoosenMode: boolean;
	Item: Item;
	NextAnim: number;
	StartExpressionEyes: ExpressionName | undefined; // technically ExpressionNameMap["Eyes"];
	StartExpressionBlush: ExpressionName | undefined;
	StartExpressionMouth: ExpressionName | undefined;
	StartExpressionEyebrows: ExpressionName | undefined;
}

// #endregion

//#region Poker Minigame

type PokerGameType = "TwoCards" | "TexasHoldem";
type PokerMode = "" | "DEAL" | "FLOP" | "TURN" | "RIVER" | "RESULT" | "END";
type PokerPlayerType = "None" | "Set" | "Character";
type PokerPlayerFamily = "None" | "Player" | "Illustration" | "Model";
type PokerHand = number[];

interface PokerAsset {
	Family: PokerPlayerFamily;
	Type: PokerPlayerType;
	Opponent: string[];
}

interface PokerPlayer {
	Type: PokerPlayerType;
	Family: PokerPlayerFamily;
	Name: string;
	Chip: number;

	/* Runtime values */
	Difficulty?: number;
	Hand?: PokerHand;
	HandValue?: number;
	Cloth?: Item | null;
	ClothLower?: Item | null;
	ClothAccessory?: Item | null;
	Panties?: Item | null;
	Bra?: Item | null;
	Character?: Character;
	Data?: TextCache;
	Image?: string;
	TextColor?: string;
	TextSingle?: TextCache;
	TextMultiple?: TextCache;
	Text?: string;
	WebLink?: string;
	Alternate?: number;
}

interface GamePokerParameters {
	Challenge?: string;
}

interface GameClubCardParameters {
	/** The built decks for the player */
	Deck: string[];
	/** The name for each deck */
	DeckName?: string[];
	Reward?: string;
	Status?: OnlineGameStatus;
	PlayerSlot?: number;
	Background?: string;
	CardBack?: number;
	// General game settings
	Settings?: {
		AutoSpectate?: boolean;
		IsAnimation?: boolean;
	};
}

interface GamePrisonParameters {
	Timer?: number;
	Role?: string;
}

interface GameMagicSchoolFindsAroundParameters {
    KitsuneQuestProgress?: number;
    TheresaQuestProgress?: number;
    TheresaBadWords?: number[];
    TheresaTooRude?: boolean;
    TheresaHideUntil?: number;
}

//#endregion

// #region Online Games

/**
 * Online game status values.
 *
 * @member "" - The game is in the setup phase.
 * @member "Running" - The game is currently running.
 *
 * @todo FIXME: "" should really be renamed Setup
 */
type OnlineGameStatus = "" | "Running";

interface GameLARPParameters {
	Status?: OnlineGameStatus;
	Class?: string;
	Team?: string;
	TimerDelay?: number;
	Level?: {
		Name: string;
		Level: number;
		Progress: number;
	}[];
}

interface GameLARPOption {
	Name: GameLARPActionName;
	Odds: number;
}

interface GameMagicBattleParameters {
	Status: OnlineGameStatus;
	House: "Independent" | "NotPlaying" | "HouseMaiestas" | "HouseVincula" | "HouseAmplector" | "HouseCorporis";
	TeamType: "FreeForAll" | "House";
}

type GameGGTSLevel = 0 | 1 | 2 | 3 | 4 | 5 | 6;

interface GameGGTSParameters {
	Level: GameGGTSLevel;
	Time: number;
	Strike: number;
	Rule: string[];
}

// #endregion

// #region Magic Battle & School stuff

type MagicSchoolHouse = "Maiestas" | "Vincula" | "Amplector" | "Corporis";
type MagicSchoolSpell = "Hogtie" | "ReleaseHogtie" | "FlyingHogtie" | "Arousal" | "Tickle" | "Pain" | "SwitchRope" | "SwitchChain" | "Fail" | "Tight";

// #endregion

// #region GGTS

type GGTSTask =
	| "ActivityBite"
	| "ActivityCaress"
	| "ActivityHandGag"
	| "ActivityKiss"
	| "ActivityLick"
	| "ActivityMasturbateHand"
	| "ActivityNod"
	| "ActivityPet"
	| "ActivityPinch"
	| "ActivitySpank"
	| "ActivityTickle"
	| "ActivityWiggle"
	| "ClothBarefoot"
	| "ClothHeels"
	| "ClothNaked"
	| "ClothSocks"
	| "ClothUnderwear"
	| "ClothUpperLowerOff"
	| "ClothUpperLowerOn"
	| "ItemArmsFeetFuturisticCuffs"
	| "ItemArmsFuturisticArmbinder"
	| "ItemArmsFuturisticCuffs"
	| "ItemArmsFuturisticStraitjacket"
	| "ItemBeltToFuck"
	| "ItemBootsFuturisticHeels"
	| "ItemBreastFuturisticBra"
	| "ItemBreastFuturisticBra2"
	| "ItemChangeGag"
	| "ItemChaste"
	| "ItemEarsDeaf"
	| "ItemEarsFuturisticEarphones"
	| "ItemFuckMachineIntensity"
	| "ItemFuckToBelt"
	| "ItemHandsFuturisticMittens"
	| "ItemHeadFuturisticMask"
	| "ItemIntensity"
	| "ItemMaskBlind"
	| "ItemMouthFuturisticBallGag"
	| "ItemMouthFuturisticPanelGag"
	| "ItemNeckFuturisticCollar"
	| "ItemPelvisFuturisticChastityBelt"
	| "ItemPelvisFuturisticTrainingBelt"
	| "ItemPose"
	| "ItemRemoveBody"
	| "ItemRemoveHead"
	| "ItemRemoveLimb"
	| "ItemTorsoFuturisticHarness"
	| "ItemTransform"
	| "ItemUnchaste"
	| "ItemUngag"
	| "LockRoom"
	| "NewRuleNoOrgasm"
	| "NoTalking"
	| "PoseBehindBack"
	| "PoseKneel"
	| "PoseLegsClosed"
	| "PoseLegsOpen"
	| "PoseOverHead"
	| "PoseStand"
	| "QueryCanFail"
	| "QueryCanFailMaster"
	| "QueryFreeWill"
	| "QueryLove"
	| "QueryLoveMaster"
	| "QueryServeObey"
	| "QueryServeObeyMaster"
	| "QuerySlaveWorthy"
	| "QuerySurrender"
	| "QuerySurrenderMaster"
	| "QueryWhatAreYou"
	| "QueryWhatIsGGTS"
	| "QueryWhoControl"
	| "QueryWhoControlMaster"
	| "RestrainLegs"
	| "UndoRuleKeepPose"
	| "UndoRuleNoOrgasm"
	| "UnlockRoom"
;

// #endregion

// #region Audio

type AudioEffectName =
	| "AdultBabyHarness"
	| "AirDoorClosing"
	| "AirDoorOpening"
	| "Bag"
	| "BalloonRubbing"
	| "BalloonStretch"
	| "Beep"
	| "BellMedium"
	| "BellSmall"
	| "Belt"
	| "BondageBouquet"
	| "BrushHair"
	| "BrushSpank"
	| "Bubbles"
	| "Buckle"
	| "CageClose"
	| "CageEquip"
	| "CageOpen"
	| "CageStruggle"
	| "ChainLong"
	| "ChainShort"
	| "Cigarette"
	| "ClothKnot"
	| "ClothSlip"
	| "CuffsMetal"
	| "Deflation"
	| "DuctTape"
	| "DuctTapeRoll"
	| "DuctTapeRollShort"
	| "EMDisable"
	| "EMLevitate"
	| "EnemaFixture"
	| "FanOpen"
	| "Flogger"
	| "FuturisticApply"
	| "Hallo"
	| "HighChair"
	| "HoodedCloak"
	| "HydraulicLock"
	| "HydraulicUnlock"
	| "Inflation"
	| "LeatherCreak"
	| "LeatherCreakWithMetal"
	| "LeatherStretching1"
	| "LeatherStretchingShort"
	| "LeatherStretchingWithMetal"
	| "LeverShort"
	| "LockerClose"
	| "LockLarge"
	| "LockSmall"
	| "MetalClip"
	| "MetalClose"
	| "MetalCuffs"
	| "MetalShut"
	| "MetalStraps"
	| "PlaceBowl"
	| "PlasticRustle"
	| "PolyesterWoosh1"
	| "PolyesterWoosh2"
	| "PolyesterWooshWithMetal1"
	| "PolyesterWooshWithMetal2"
	| "PolyesterWooshWithMetal3"
	| "Pour"
	| "PutDownPlastic"
	| "RopeLong"
	| "RopeShort"
	| "SciFiBeeps"
	| "SciFiConfigure"
	| "SciFiEffect"
	| "SciFiPump"
	| "Shocks"
	| "Slime"
	| "SmackCrop"
	| "SoftCloth1"
	| "SoftCloth2"
	| "SoftClothWithMetal1"
	| "SoftClothWithMetal2"
	| "SofterCageClose"
	| "SoftFurniture"
	| "SpankSkin"
	| "Squeak"
	| "SqueakyToy"
	| "Sybian"
	| "TightLeatherStretch"
	| "TightLeatherStretchWithMetalLong"
	| "Unlock"
	| "VibrationCooldown"
	| "VibrationEdgeHigh"
	| "VibrationEdgeLow"
	| "VibrationEdgeMedium"
	| "VibrationLong1"
	| "VibrationLong2"
	| "VibrationMaximum"
	| "VibrationShort"
	| "VibrationTeaseLow"
	| "VibrationTeaseMedium"
	| "Vibrator"
	| "Wand"
	| "WandBig"
	| "Whip1"
	| "Whip2"
	| "WhipCrack"
	| "WoodenCuffs"
	| "WoodFurniture"
	| "Zipper1"
	| "ZipTie";

type AudioSoundEffect = [sound: AudioEffectName, volume: number];

interface AudioEffect {
	/** The sound effect name */
	Name: AudioEffectName;

	/** The sound file, or files to choose from randomly */
	File: string | string[];
}

/**
 * Sound effect detector for chat messages.
 */
interface AudioChatAction {
	/** Is that action applicable for that chat message? */
	IsAction: (data: ServerChatRoomMessage) => boolean;

	/** Extracts the actual sound effect from the chat message */
	GetSoundEffect: (data: ServerChatRoomMessage, metadata: IChatRoomMessageMetadata) => (AudioSoundEffect | AudioEffectName | null);
}

// #endregion

// #region Character drawing

/** What {@link DrawCharacter} draws, besides the position and zoom */
interface DrawCharacterOptions {
	/** Whether the character's height modifier is applied. Default: true */
	respectHeightRatio?: boolean;
	/** Canvas to draw the avatar to. Defaults to `MainCanvas` */
	destCanvas?: CanvasRenderingContext2D;
	/** Whether to draw the character avatar. Default: true */
	drawAvatar?: boolean;
	/** Whether to draw the character name. Sensory deprivation can still hide it. Default: true */
	drawName?: boolean;
	/** Whether to draw the arousal meter. Default: false */
	drawArousalMeter?: boolean;
	/** Whether to draw the chat-game overlay and the hidden-item icon. Default: true */
	drawOverlay?: boolean;
	/** Whether to draw the status bubble. Default: false */
	drawStatusBubble?: boolean;
	/** Whether to draw the item group zones. Default: false */
	drawZones?: boolean;
}

interface TextureAlphaMask {
	X: number;
	Y: number;
	Url: string;
	Mode: "destination-in" | "destination-out";
	/** The priority of the mask, -1 means it will ignores priority and applied to the layers on top of it */
	Priority: number;
}

/** Options available to most draw calls */
type DrawOptions = {
	/** Transparency between 0-1 */
	Alpha?: number;
	/** Area in original image to draw in format `[left, top, width, height]` */
	SourcePos?: RectTuple;
	/** Width of the drawn image, defaults to width of original image */
	Width?: number;
	/** Height of the drawn image, defaults to height of original image */
	Height?: number;
	/** If image should be flipped vertically */
	Invert?: boolean;
	/** If image should be flipped horizontally */
	Mirror?: boolean;
	/** Zoom factor */
	Zoom?: number;
	/** Translation X */
	TranslationX?: number;
	/** Translation Y */
	TranslationY?: number;
	/** Scale X */
	ScaleX?: number;
	/** Scale Y */
	ScaleY?: number;
	/** Rotation */
	Rotation?: number;
	/* Color of the image to draw */
	HexColor?: HexColor;
	/* Whether or not it is drawn in full alpha mode */
	FullAlpha?: boolean;
	/** A list of alpha masks to apply to the call */
	readonly AlphaMasks?: readonly RectTuple[];
	/** Blending mode for drawing the image */
	BlendingMode?: GlobalCompositeOperation;
	/** A list of mask layers to apply to the call */
	readonly TextureAlphaMask?: readonly TextureAlphaMask[];
}

/**
 * A callback function used for clearing a rectangular area of a canvas
 * @param {number} x - The x coordinate of the left of the rectangle to clear
 * @param {number} y - The y coordinate of the top of the rectangle to clear
 * @param {number} w - The width of the rectangle to clear
 * @param {number} h - The height of the rectangle to clear
 */
type ClearRectCallback = (x: number, y: number, w: number, h: number) => void;

/**
 * A callback function used to draw a canvas on a canvas
 * @param {HTMLImageElement | HTMLCanvasElement} Img - The canvas to draw
 * @param {number} x - The x coordinate to draw the canvas at
 * @param {number} y - The y coordinate to draw the canvas at
 */
type DrawCanvasCallback = (
	img: HTMLImageElement | HTMLCanvasElement,
	x: number,
	y: number,
	alphaMasks?: RectTuple[],
	maskLayers?: TextureAlphaMask[],
	transforms?: DrawTransforms,
) => void;

/** The layering screen's transformations of a layer */
type DrawTransforms = Required<Pick<DrawOptions, "TranslationX" | "TranslationY" | "ScaleX" | "ScaleY" | "Rotation">>;

/**
 * A callback function used to draw an image to a canvas
 * @param {string} src - The URL of the image to draw
 * @param {number} x - The x coordinate to draw the image at
 * @param {number} y - The y coordinate to draw the image at
 * @param {RectTuple[]} [alphaMasks] - A list of alpha masks to apply to the image when drawing
 * @param {number} [opacity=1] - The opacity at which to draw the image with
 * @param {boolean} [rotate=false] - If the image should be rotated by 180 degrees
 * @param {string} [blendingMode="source-over"] - blending mode for drawing the image
 */
type DrawImageCallback = (
	src: string,
	x: number,
	y: number,
	options?: DrawOptions
) => void;

/**
 * A callback function used to draw a colorized image to a canvas
 * @callback drawImageColorize
 * @param {string} src - The URL of the image to draw
 * @param {number} x - The x coordinate to draw the image at
 * @param {number} y - The y coordinate to draw the image at
 * @param {BCColor} color - The color to apply to the image
 * @param {boolean} fullAlpha - Whether or not to apply color to the entire image
 * @param {RectTuple[]} [alphaMasks] - A list of alpha masks to apply to the image when drawing
 * @param {number} [opacity=1] - The opacity at which to draw the image with
 * @param {boolean} [rotate=false] - If the image should be rotated by 180 degrees
 * @param {GlobalCompositeOperation} [blendingMode="source-over"] - blending mode for drawing the image
 */
type DrawImageColorizeCallback = (
	src: string,
	x: number,
	y: number,
	options?: DrawOptions
) => void;

interface CommonDrawCallbacks {
	/**
	 * A callback to clear an area of the main character canvas
	 */
	clearRect: ClearRectCallback;
	/**
	 * A callback to clear an area of the blink character canvas
	 */
	clearRectBlink: ClearRectCallback;
	/**
	 * Function used to draw a canvas on top of the normal canvas
	 */
	drawCanvas: DrawCanvasCallback;
	/**
	 * Function used to draw a canvas on top of the blink canvas
	 */
	drawCanvasBlink: DrawCanvasCallback;
	/**
	 * A callback to draw an image to the main character canvas
	 */
	drawImage: DrawImageCallback;
	/**
	 * A callback to draw an image to the blink character canvas
	 */
	drawImageBlink: DrawImageCallback;
	/**
	 * A callback to draw a colorized image to the main character canvas
	 */
	drawImageColorize: DrawImageColorizeCallback;
	/**
	 * A callback to draw a colorized image to the blink character canvas
	 */
	drawImageColorizeBlink: DrawImageColorizeCallback;
}

interface DynamicDrawingData<T extends AnimationPersistentData = AnimationPersistentData> {
	C: Character;
	X: number;
	Y: number;
	CA: Item;
	GroupName: AssetGroupName;
	Color: BCColor;
	Opacity: number;
	Property: ItemProperties;
	A: Asset;
	G: AssetName;
	AG: AssetGroup;
	L: LayerName;
	Pose: AssetPoseName | NullPoseType;
	LayerType: string;
	BlinkExpression: string;
	drawCanvas: DrawCanvasCallback;
	drawCanvasBlink: DrawCanvasCallback;
	AlphaMasks: RectTuple[];
	/** The layer's transformations; {@link drawCanvas} and {@link drawCanvasBlink} already apply them */
	Transforms: DrawTransforms;
	PersistentData: () => T;
}

/**
 * Drawing overrides that can be returned by a dynamic BeforeDraw function
 */
interface DynamicBeforeDrawOverrides {
	Property?: ItemProperties;
	CA?: Item;
	GroupName?: AssetGroupName;
	Color?: BCColor;
	Opacity?: number;
	X?: number;
	Y?: number;
	LayerType?: string;
	L?: LayerName;
	AlphaMasks?: RectTuple[];
	Pose?: AssetPoseName | NullPoseType;
}

type DynamicDrawTextEffect = "burn";
type DrawingResizeMode = 1 | 2 | 3;
type DynamicDrawTextDirection = -1 | 1;
type DynamicDrawTextCurve = -1 | 1;

interface DynamicScriptCallbackData<T extends AnimationPersistentData = AnimationPersistentData> {
	C: Character;
	Item: Item;
	PersistentData: () => T;
}

// #endregion

//#region Infiltration/Pandora

interface InfiltrationMissionStateBase {
	// Mission: InfiltrationMissionType;
	Difficulty: 0 | 1 | 2 | 3 | 4;
	Found: boolean;
	Fail?: boolean;
}

interface InfiltrationMissionStateRescue extends InfiltrationMissionStateBase {
	Mission: "Rescue";
	Target: "NPC";
	Name: string;
	PrivateRoom: boolean;
}

interface InfiltrationMissionStateKidnap extends InfiltrationMissionStateBase {
	Mission: "Kidnap";
	Target: "NPC";
	Name: string;
	PrivateRoom: boolean;
}

interface InfiltrationMissionStateRetrieve extends InfiltrationMissionStateBase {
	Mission: "Retrieve";
	Target: InfiltrationObjectListType;
	Name: string;
}

interface InfiltrationMissionStateCatBurglar extends InfiltrationMissionStateBase {
	Mission: "CatBurglar";
}

interface InfiltrationMissionStateReverseMaid extends InfiltrationMissionStateBase {
	Mission: "ReverseMaid";
}

interface InfiltrationMissionStateSteal extends InfiltrationMissionStateBase {
	Mission: "Steal";
	Target: InfiltrationObjectListType;
	Name: string;
}

type InfiltrationMissionStateType =
	| InfiltrationMissionStateRescue
	| InfiltrationMissionStateKidnap
	| InfiltrationMissionStateRetrieve
	| InfiltrationMissionStateCatBurglar
	| InfiltrationMissionStateReverseMaid
	| InfiltrationMissionStateSteal
;

type InfiltrationMissionType = "Rescue" | "Kidnap" | "Retrieve" | "CatBurglar" | "ReverseMaid" | "Steal";

type InfiltrationObjectListType = "USBKey" | "BDSMPainting" | "GoldCollar" | "GeneralLedger" | "SilverVibrator" | "DiamondRing" | "SignedPhoto" | "PandoraPadlockKeys";

type InfiltrationTargetType = "NPC";

interface InfiltrationMissionTarget {
	Type: InfiltrationTargetType;
	Name: string;
	/** Whether the target was found */
	Found?: boolean;
	/** Whether the mission failed */
	Fail?: boolean;
	/** Whether this is an Rescue NPC mission from having a Private Room character kidnapped */
	PrivateRoom?: boolean;
}

type PandoraDirection = "North" | "South" | "East" | "West";
type PandoraFloorDirection = "StairsUp" | "StairsDown" | PandoraDirection;
type PandoraFloors = "Ground" | "Second" | "Underground";

interface PandoraSpecialRoom {
	Floor: "Exit" | "Search" | "Rest" | "Paint";
}

interface PandoraBaseRoom {
	Floor: PandoraFloors;
	Background: string;
	Character: NPCCharacter[];
	Path: (PandoraBaseRoom | PandoraSpecialRoom)[];
	PathMap: PandoraBaseRoom[];
	Direction: string[];
	DirectionMap: PandoraFloorDirection[];

	/* SearchRoom */
	SearchSquare?: {
		X: number;
		Y: number;
		W: number;
		H: number;
	}[];
	ItemX?: number;
	ItemY?: number;

	/* PaintRoom */
	Graffiti?: number;
}

//#endregion

//#region Crafting items

/**
 * The available crafting subscreens.
 *
 * Note that this list _may_ be incomplete, as additional entries can be added be added by third parties via {@link CraftingSlotModes}
 */
type CraftingMode = (
	"Slot"
	| "Reorder"
	| "Delete"
	| "Name"
	| "Color"
	| "Extended"
	| "Tighten"
	| "OverridePriority"
);

/**
 * A namespace with helper types for implementing custom crafting slot modes; modes that can be added by adding a callback to {@link CraftingSlots.modeData}.
 */
declare namespace CraftingSlotsMode {
	/** The return type of {@link Callback} representing mode-specific heading and mode-accept-button customization */
	interface Result {
		/**
		 * The color of the `mode-accept` button's question mark icon.
		 * @default "white"
		 */
		modeAcceptQuestionColor?: string;
		/**
		 * The image source of the `mode-accept` button.
		 * @default "./Icons/Crafting.png"
		 */
		modeAcceptImgSrc?: string;
		/**
		 * The tooltip content of the `mode-accept` button.
		 *
		 * Should contain a more extensive description of the relevant crafting mode (if so required; see {@link Result.heading}).
		 * @default undefined
		 */
		modeAcceptTooltip?: string | Node | readonly (string | Node)[];
		/**
		 * A click listener for the `mode-accept` button.
		 *
		 * If present, the button should serve a "accept all changes" type of role.
		 *
		 * If absent, disable the button.
		 * @default undefined
		 */
		modeAcceptListener?: null | ((this: HTMLButtonElement, ev: PointerEvent) => void);
		/**
		 * The content of the main crafting slot heading.
		 *
		 * Must contain a 1-line summary of the relevant crafting mode. See {@link Result.modeAcceptTooltip} if a more extensive description is also desired.
		 */
		heading: string | Node | readonly (string | Node )[];
	}

	/** Arguments for {@link Callback} representing a crafting item + button pair */
	interface Args {
		/** The crafting item (if any) associated with the button */
		craft: null | CraftingItem;
		/** The `.crafting-slot-button` button in question */
		button: HTMLButtonElement;
		/** Multi select listeners that can be attached to the button in order to implement `click` and `shift + click` selection behavior */
		multiSelectListeners: {
			click: (this: HTMLButtonElement, ev: PointerEvent) => void,
			focus: (this: HTMLButtonElement, ev: FocusEvent) => void,
		};
	}

	/**
	 * The to-be registered callback
	 * @param crafts A list of crafting arguments, which most prominently include the crafting items and their respective buttons
	 * @returns The final mode-specific config
	 */
	type Callback = (crafts: readonly Args[]) => Result;

	type Data = {
		/** The `<select>` label associated with the registered slot mode. If absent, default to the `TextGet(Label${SlotModeName})` output */
		selectLabel?: string;
		/** The to-be registered callback used for setting up mode-specific configurations */
		readonly callback: Callback;
	}
}

/** All registered crafting slot modes (see {@link CraftingSlotsMode}) */
interface CraftingSlotModeData extends Record<Extract<CraftingMode, "Slot" | "Reorder" | "Delete">, CraftingSlotsMode.Data> {
	Slot: CraftingSlotsMode.Data;
	Reorder: CraftingSlotsMode.Data;
	Delete: CraftingSlotsMode.Data;
}

/** All `Slot`-adjecant crafting modes */
type CraftingSlotModes = keyof CraftingSlotModeData;

/**
 * An object representing fully parsed crafting-related information and, as such,
 * lacks properties for pre-configuring items.
 * @see {@link Item.Craft}
 */
interface CraftingPartialItem {
	/** The name of the crafted item. */
	Name: string;
	/** The name of the crafter. */
	MemberName?: string;
	/** The member ID of the crafter. */
	MemberNumber?: number;
	/** The custom item description. */
	Description: string;
	/**
	 * The crafted item effect.
	 * @deprecated superseded by {@link CraftingItem.Effects}
	 */
	Property?: CraftingPropertyType;
	/** The crafted item effects mapped to their effect strength. */
	Effects: Partial<Record<CraftingPropertyType, number>>;
	/** Whether the crafted item should be private or not. */
	Private: boolean;
	/**
	 * Whether the craft belongs to an equipped item. A value of `false` implies that the object is a full {@link CraftingItem}.
	 * @default undefined | true
	 */
	Partial?: boolean;
}

/**
 * An object representing unparsed crafting-related information, including properties for pre-configuring items.
 * @see {@link DialogInventoryItem.Craft}
 */
interface CraftingItem extends CraftingPartialItem {
	Partial: false;
	/** The comma-separated color(s) of the item. */
	Color: string;
	/** The name of the lock or, if absent, an empty string. */
	Lock: "" | AssetLockType;
	/** The name of the item; see {@link Asset.Name}. */
	Item: AssetName;
	/**
	 * An integer (or `null`) representing the item layering priority; see {@link ItemProperties.OverridePriority}.
	 * @deprecated - superseded by {@link CraftingItem.ItemProperty}
	 */
	OverridePriority?: null | number;
	/**
	 * A record with a select few (optional) extra item properties:
	 * - {@link ItemProperties.OverridePriority} in either its record or number form.
	 * - Properties as specified in {@link ExtendedItemData.baselineProperty}
	 */
	ItemProperty: ItemProperties | null;
	/**
	 * A record for extended items mapping screen names to option indices.
	 * @see {@link ItemProperties.TypeRecord}
	 */
	TypeRecord?: null | TypeRecord;
	/**
	 * Whether the crafting item is eligible for use.
	 * Only relevant if the player is the craft's owner but do they not own the underlying item (_e.g._ due to an inventory wipe).
	 */
	Disabled?: boolean;
	/**
	 * A tighten-/loosen-specific modifier to-be added to the base difficulty[1] of the item
	 *
	 * [1] The sum of the asset difficulty, `Bondage` skill modifier and crafted property `Secure`/`Loose` modifiers.
	 */
	DifficultyFactor?: number;
}

/**
 * A currently selected struct with an items crafting-related information.
 * @see {@link Item.Craft}
 */
interface CraftingItemSelected {
	/** The name of the crafted item. */
	Name: string;
	/** The custom item description. */
	Description: string;
	/**
	 * A tighten-/loosen-specific modifier to-be added to the base difficulty[1] of the item
	 *
	 * [1] The sum of the asset difficulty, `Bondage` skill modifier and crafted property `Secure`/`Loose` modifiers.
	 */
	DifficultyFactor: number;
	/** The comma-separated color(s) of the item. */
	Color: string;
	/** The names of the crafted item's supported assets. */
	Assets: readonly Asset[];
	/**
	 * The first member of the {@link CraftingItemSelected.Assets} array.
	 *
	 * The asset is guaranteed to satisfy `Asset.Group.Name === Asset.DynamicGroupName` _if_ any of the list members satisfy this condition.
	 *
	 * Will be `undefined` upon creating a new craft prior to the user picking the underlying item.
	 */
	get Asset(): Asset | undefined;
	/** The crafted item properties mapped to their property strength. */
	Effects: Partial<Record<CraftingPropertyType, number>>;
	/** The lock as equipped on the item or, if absent, `null`. */
	Lock: Asset | null;
	/** Whether the crafted item should be private or not. */
	Private: boolean;
	/**
	 * A record for extended items mapping screen names to option indices.
	 * @see {@link ItemProperties.TypeRecord}
	 */
	TypeRecord: null | TypeRecord;
	/**
	 * A record with a select few (optional) extra item properties:
	 * - {@link ItemProperties.OverridePriority} in either its record or number form.
	 * - Properties as specified in {@link ExtendedItemData.baselineProperty}
	 */
	ItemProperty: ItemProperties;
	/** Get or set the `OverridePriority` property of {@link CraftingItemSelected.ItemProperty} */
	get OverridePriority(): undefined | AssetLayerOverridePriority;
	set OverridePriority(value: undefined | AssetLayerOverridePriority);
 }

/** A struct with tools for validating {@link CraftingItem} properties. */
interface CratingValidationStruct {
	/** The validation function */
	Validate: (craft: CraftingItem, asset: Asset | null, checkPlayerInventory: boolean, partial: boolean) => boolean;
	/** A function that creates default values for when the validation fails */
	GetDefault: (craft: CraftingItem, asset: Asset | null, checkPlayerInventory: boolean, partial: boolean) => any;
	/** The {@link CraftingStatusType} code for when the validation fails */
	StatusCode: CraftingStatusType;
	/** Marker for properties present in both {@link CraftingItem} and {@link CraftingPartialItem}. Used for partial crafting item validation. */
	Partial?: boolean;
}

declare namespace CraftingJSON {
	/** The data structure as returned by {@link CraftingJSON.encode} */
	export interface DataEncoded {
		/** The version of the file format */
		version: 1;
		/** The date & time on which the crafts were exported (see {@link Date.toLocaleString}) */
		date: string;
		/** A list of base64-encoded {@link CraftingItem} object strings or null if the craft is empty */
		crafts: (null | string)[];
	}

	export interface DataDecoded extends Omit<DataEncoded, "crafts" | "date"> {
		crafts: (null | CraftingItem)[];
	}

	interface ParsingOutputBase {
		/** The status code */
		status: CraftingStatusType;
		/** All crafted item indices within the `data.crafts` list that encountered a critical error during their validation */
		errors?: Set<number>;
		/** The decoded crafted item JSON data */
		data?: CraftingJSON.DataDecoded;
	}

	interface ParsingOutputErr extends ParsingOutputBase {
		status: 0;
		errors?: never;
		data?: never;
	}

	interface ParsingOutputOk extends Required<ParsingOutputBase> {
		status: 1 | 2;
	}

	/** A status object based on the stringified JSON data as decoded by {@link CraftingJSON.decode} */
	export type ParsingOutput = ParsingOutputErr | ParsingOutputOk;
}


//#endregion

//#region Color

/** An object defining a group of layers which can be colored together */
interface ColorGroup {
	/** The name of the color group */
	name: null | string;
	/** The layers contained within the color group */
	layers: AssetLayer[];
	/** The color index for the color group - this is the lowest color index of any of the layers within the color group */
	colorIndex: number;
}

/** A fully mutable subset of {@link ItemColorStateType} */
interface ItemColorExitState extends Pick<ItemColorStateType, "colors" | "initialColors" | "defaultColors" | "opacity" | "initialOpacity" | "defaultOpacity" | "editOpacity" > {
	initialColors: BCColor[];
	initialOpacity: number[];
	defaultColors: BCColor[];
	defaultOpacity: number[];
}

/**
 * A callback function that is called when the item color UI exits
 * @param c - The character being colored
 * @param colorState - The new colors and opacities
 * @param save - Whether the item's appearance changes should be saved
 * @param root - The root DOM element of the subscreen (if any)
 */
type ItemColorExitListener = (
	colorState: ItemColorExitState,
	save: boolean,
	root: null | HTMLElement,
) => void;

interface ItemColorStateType {
	colorGroups: ColorGroup[];
	/** The colors of the item */
	colors: BCColor[];
	/**
	 * The colors of the item after the last save in the color picker.
	 *
	 * Relevant for items with multiple colorable layers, as one may access the color picker multiple times from within the same item color screen.
	 *
	 * @see {@link ItemColorStateType.initialColors} for the default value
	 */
	intermediateSavedColors: readonly BCColor[];
	/** The initial colors of the item prior to entering the item color screen */
	readonly initialColors: readonly BCColor[];
	/**
	 * The underlying assets default colors.
	 * @see {@link Asset.DefaultColor}
	 */
	readonly defaultColors: readonly BCColor[];
	/** The opacity of the item */
	opacity: number[];
	/**
	 * The opacity of the item after the last save in the color picker.
	 *
	 * Relevant for items with multiple colorable layers, as one may access the color picker multiple times from within the same item color screen.
	 *
	 * @see {@link ItemColorStateType.initialOpacity} for the default value
	 */
	intermediateSavedOpacity: readonly number[];
	/** The initial opacity of the item prior to entering the item color screen */
	readonly initialOpacity: readonly number[];
	/**
	 * The underlying assets default opacity.
	 * @see {@link AssetLayer.Opacity} of the asset's layers
	 */
	readonly defaultOpacity: readonly number[];
	simpleMode: boolean;
	paginationButtonX: number;
	cancelButtonX: number;
	saveButtonX: number;
	resetButtonX: number;
	colorPickerButtonX: number;
	colorDisplayButtonX: number;
	contentY: number;
	groupButtonWidth: number;
	pageSize: number;
	pageCount: number;
	/** Whether the opacity is user-configurable */
	editOpacity: boolean;
	drawImport?: () => Promise<string>;
	drawExport?: (data: string) => Promise<void>;
}

/** A hexadecimal color code */
type HexColor = `#${string}`;

/**
 * A hexadecimal color code or one of BC's more specialized color literals (which an item may or may not support).
 *
 * - `Default`: Use the default color of the .png without modification
 * - `White`/`Black`/`Asian`: Use skin color specific .png files (used by the body)
 */
type BCColor = (
	"Default"
	| "Black"
	| "White"
	| "Asian"
	| HexColor
)

/** A HSV color value */
interface HSVColor {
	H: number;
	S: number;
	V: number;
}

interface ColorPickerColorInput {
	readonly colorString?: string,
	readonly hsv?: Readonly<HSVColor>,
	readonly opacity?: number,
}

interface ColorPickerInitOptions {
	/** The root element or `color-picker` fieldset (or ID thereof) in the color picker subscreen; defaults to {@link ColorPicker.ids.root} */
	root?: ElementHelp.ElementOrId;
	/** A custom heading to-be assigned to the color picker's `<h1>` element */
	heading?: string | Element | readonly (string | Element)[];
	/**
	 * A custom input event listener that will to be triggered by any valid input changes of the underlying interactive elements (hue slider, opacity slider, tint slider or output text).
	 */
	onInput?: (elem: HTMLFieldSetElement, ev: CustomEvent<{ source: "hue" | "opacity" | "tint" | "output" }>) => any;
	/**
	 * A callback to-be executed upon closing the color picker.
	 */
	onExit?: ItemColorExitListener;
	/**
	 * A custom color state.
	 * Defaults to {@link ItemColorState} if not provided.
	 */
	colorState?: Prettify<Pick<ItemColorStateType, "editOpacity" | "opacity" | "colors"> & Partial<Pick<ItemColorStateType, "defaultOpacity" | "defaultColors">>>;
	/** Whether the color picker should be disabled or not */
	disabled?: boolean;
	/** The dimensions of the color picker screen */
	shape?: Readonly<RectTuple>;
	/**
	 * Whether omitting an option will keep its currently configured state or reset it to its default whenever an explicit option is absent
	 * @default false
	 */
	reset?: boolean;
	dispatch?: boolean;
}

// #end region

// #region Log

interface LogRecord {
	Name: LogNameType[LogGroupType];
	Group: LogGroupType;
	Value: number | string[] | undefined;
}

/** The logging groups as supported by the {@link LogRecord.Group} */
type LogGroupType = keyof LogNameType;

type LogNameAdvanced =
	| `BlockScreen`
	| `BlockAppearance`
	| `BlockItemGroup`
;

type LogNPCNames = "Amanda" | "Sarah" | "Sidney" | "Jennifer" | "AmandaSarah" | "SarahIntro" | "Julia" | "Yuki" | "Mildred";

/** An interface mapping {@link LogRecord.Group} types to valid {@link LogRecord.Name} types */
interface LogNameType {
	Arcade: "DeviousChallenge",
	Asylum: "Committed" | "Isolated" | "ForceGGTS" | "ReputationMaxed" | "Escaped",
	BadGirl: "Caught" | "Joined" | "Stolen" | "Hide",
	Cell: "Locked" | "KeyDeposit",
	College: "TeacherKey",
	Import: "BondageCollege",
	Introduction: "MaidOpinion" | "DailyJobDone",
	JoinedStable: "Pony" | "PonyExam" | "Trainer" | "TrainerExam",
	LockPick: "FailedLockPick",
	LoverRule: "BlockLoverLockSelf" | "BlockLoverLockOwner",
	MagicSchool: "Mastery",
	Maid: "JoinedSorority" | "LeadSorority" | "MaidsDisabled",
	MainHall: "IntroductionDone",
	Management: "ClubMistress" | "ClubSlave" | "ReleasedFromOwner" | "MistressWasPaid",
	"NPC-Amanda": "AmandaLover" | "AmandaCollared" | "AmandaCollaredWithCurfew" | "AmandaMistress",
	"NPC-AmandaSarah": "AmandaSarahLovers",
	"NPC-Jennifer": "JenniferLover" | "JenniferCollared" | "JenniferMistress" | "JenniferCollaredWithCurfew",
	"NPC-Sarah": "SarahLover" | "SarahCollared" | "SarahCollaredWithCurfew",
	"NPC-SarahIntro": "SarahWillBePunished" | "SarahCameWithPlayer",
	"NPC-Sidney": "SidneyLover" | "SidneyMistress" | "SidneyCollared" | "SidneyCollaredWithCurfew",
	"NPC-Julia": "Dominant" | "Submissive",
	"NPC-Yuki": "Dominant" | "Submissive",
	"NPC-Mildred": "Dominant" | "Submissive",
	OwnerRule: (
		"BlockChange"
		| "BlockTalk"
		| "BlockEmote"
		| "BlockWhisper"
		| "BlockChangePose"
		| "BlockAccessSelf"
		| "BlockAccessOther"
		| "BlockKey"
		| "BlockFamilyKey"
		| "BlockOwnerLockSelf"
		| "BlockRemote"
		| "BlockRemoteSelf"
		| "BlockNickname"
		| "ReleasedCollar"
		| LogNameAdvanced
		| "ForbiddenWords"
		| "ForbiddenWordsMute"
	),
	PrivateRoom: (
		"RentRoom"
		| "Expansion"
		| "SecondExpansion"
		| "Wardrobe"
		| "Cage"
		| "OwnerBeepActive"
		| "OwnerBeepTimer"
		| "Security"
		| "BedWhite"
		| "BedBlack"
		| "BedPink"
	),
	Rule: "BlockChange" | "LockOutOfPrivateRoom" | "BlockCage" | "SleepCage",
	Sarah: "KidnapSophie",
	Shibari: "Training",
	SkillModifier: "ModifierDuration" | "ModifierLevel",
	SlaveMarket: "Auctioned",
	Disclaimer: "Accepted",
}

// #end region

// #region dialog

interface FavoriteState {
	TargetFavorite: boolean;
	PlayerFavorite: boolean;
	Icon?: FavoriteIcon;
	UsableOrder: DialogSortOrder;
	UnusableOrder: DialogSortOrder;
}

interface DialogInventoryItem extends Item {
	Worn: boolean;
	Icons: InventoryIcon[];
	SortOrder: string;
	Vibrating: boolean;
	Craft?: CraftingItem;
}

type DialogSelfMenuName = "Expression" | "Pose" | "SavedExpressions" | "OwnerRules";

// #end region

// #region Notification

type NotificationAudioType = 0 | 1 | 2;
type NotificationAlertType = 0 | 1 | 3 | 2;
type NotificationEventType = "ChatMessage" | "ChatJoin" | "Beep" | "Disconnect" | "Test" | "Larp";

interface NotificationSetting {
	AlertType: NotificationAlertType,
	Audio: NotificationAudioType,
}

interface NotificationData {
	body?: string,
	character?: Character,
	useCharAsIcon?: boolean,
	memberNumber?: number,
	characterName?: string,
	chatRoomName?: string,
	/**
	 * If this is set, the beep sound will ring even if we have focus
	 */
	alarmWhenFocused?: boolean,
}

interface NotificationBeep {
	Message: string;
	Duration: number;
	ClickHandler?: (event: PointerEvent) => void;
	Silent?: boolean;
	/** Internal use; timer that is set when the beep first appears on screen */
	Timer?: number;
}

// #end region

// #region fortune wheel

/** A union of valid wheel of fortune button colors */
type WheelFortuneColor = "Blue" | "Gold" | "Gray" | "Green" | "Orange" | "Purple" | "Red" | "Yellow";

/** Base type for fortune wheel options */
interface WheelFortuneOptionType {
		/** A single-character UTF16 string with the option's ID */
		ID: string;
		/** The color of the option button */
		Color: WheelFortuneColor;
		/** An optional script that will be executed whenever the option is picked */
		Script?: () => void;
}

// #end region

// #region drawing

/** Drawing options for an item's preview box */
interface PreviewDrawOptions {
	/** The character using the item (used to calculate dynamic item descriptions/previews) */
	C?: Character;
	/** The preview box description. */
	Description?: string;
	/** The background color to draw the preview box in - defaults to white */
	Background?: string;
	/** The foreground (text) color to draw the description in - defaults to black */
	Foreground?: string;
	/** Whether or not to add vibration effects to the item - defaults to false */
	Vibrating?: boolean;
	/** Whether or not to draw a border around the preview box */
	Border?: boolean;
	/** Whether or not the button should enable hover behavior (background color change) */
	Hover?: boolean;
	/** The background color that should be used on mouse hover, if any */
	HoverBackground?: string;
	/** Whether or not the element is disabled (prevents hover functionality) */
	Disabled?: boolean;
	/** A list of images to draw in the top-left of the preview box */
	Icons?: readonly InventoryIcon[];
	/** The crafted properties of the item */
	Craft?: CraftingItem;
	/** The width of the preview rectangle */
	Width?: number;
	/** The height of the preview rectangle */
	Height?: number;
}

// #end region


// #region Chat Room Maps

interface ChatRoomView extends Required<Pick<ScreenFunctions,"Resize" | "Run" | "MouseDown" | "MouseUp" | "MouseMove" | "MouseWheel" | "Click" | "Draw" | "KeyDown" | "KeyUp">> {
	Activate?: () => void;
	Deactivate?: () => void;
	DrawUi: () => void;
	RoomUpdated?: () => void;
	RightClick?: (event: PointerEvent) => void;
	CanStartWhisper?: (C: Character) => boolean;
	CanLeave?: () => boolean;
	Screenshot: () => void;
}

type ChatRoomMapType = "Always" | "Hybrid" | "Never";

type ChatRoomMapDirectionWithEmptySpace = "" | "West" | "East" | "North" | "South";
type ChatRoomMapDirection = "West" | "East" | "North" | "South";

type ChatRoomMapObjectType = (
	| "EmptySpace"
	| "FloorDecoration"
	| "FloorDecorationThemed"
	| "FloorDecorationParty"
	| "FloorDecorationCamping"
	| "FloorDecorationExpanding"
	| "FloorDecorationAnimal"
	| "FloorItem"
	| "FloorObstacle"
	| "FloorNumber"
	| "FloorLetter"
	| "FloorIcon"
	| "WallDecoration"
	| "Banners"
	| "FloorFoamTiles"
	| "Functional"
	| "WallPath"
	| "Bedroom"
	| "LivingRoom"
	| "Kitchen"
	| "Office"
	| "School"
	| "ABDL"
	| "Bathroom"
);

type ChatRoomMapTileType = "Floor" | "FloorExterior" | "Wall" | "Water";

/** A map doodad stored on the account, such as `Object:100`. */
type MapDoodadRef = `${"Tile" | "Object" | "Effect"}:${number}`;

// Treat all doodad objects as (immutable) singletons
interface ChatRoomMapDoodad {
	readonly DoodadType?: "Tile" | "Object" | "Effect";
	readonly Type: string;
	readonly ID: number;
	readonly Unique?: boolean;
	readonly Name?: string;
	/** On load, this doodad is replaced by another doodad with this id */
	readonly DeprecatedID?: number;
	/** Palette image name. Only shown in the editor. */
	readonly PaletteImage?: string;
}

/** {@link MapDoodadIsPhysicalElement}  */
interface ChatRoomMapPhysicalElement extends ChatRoomMapDoodad {
	readonly Style: string;
	readonly Rotation?: number;
	readonly TransparencyCutoutHeight?: number;
	readonly Transparency?: number;
	readonly OccupiedStyle?: "WoodOpen" | "MetalOpen" | "RoyalDoorOpen" | "SteelDoorOpen" | "GrayDoorOpen" | "BrownDoorOpen";
	readonly CanEnter?: (direction: ChatRoomMapDirectionWithEmptySpace) => boolean;
	readonly OnEnter?: () => void;
	readonly BlockVision?: boolean;
	readonly BlockHearing?: boolean;
	readonly Top?: number;
	readonly Left?: number;
	readonly Width?: number;
	readonly Height?: number;
	readonly CanPlaceOnFloors?: boolean; // default true
	readonly CanPlaceOnWalls?: boolean; // ex. Banners
	readonly CanPlaceInWalls?: boolean; // ex. Doors
	/** Its picture joins up with the same objects next to it, so admins can't turn or size it */
	readonly JoinsNeighbors?: boolean;
}

/** {@link MapDoodadIsTile}  */
interface ChatRoomMapTile extends ChatRoomMapPhysicalElement {
	readonly Type: ChatRoomMapTileType;
}

/** {@link MapDoodadIsObject}  */
interface ChatRoomMapObject extends ChatRoomMapPhysicalElement {
	readonly Type: ChatRoomMapObjectType;
	readonly Exit?: boolean;
	/** The config a cell gets when this object is placed there */
	readonly DefaultObjectConfig?: ChatRoomMapObjectConfig;
	readonly AssetGroup?: AssetGroupItemName;
	readonly AssetName?: AssetName;
	readonly IsVisible?: () => boolean;
	readonly BuildImageName?: (X: number, Y: number) => string;
	/** The color the object is drawn in, the way clothes are colored, opacity included (#RRGGBBAA) */
	readonly BuildImageColor?: (X: number, Y: number) => HexColor | null;
	readonly OnClick?: (x: number, y: number) => void;
	/** Whether admins can make the object a tether point, where leashes can be tied */
	readonly CanBeTetherPoint?: boolean;
	/** Whether admins can turn, size and color the object once placed; default true */
	readonly CanBeCustomized?: boolean;
	/**
	 * The layers the object is drawn with, in order, on top of each other.
	 * Objects that don't list any get a single plain layer when the map data is loaded.
	 * The plain `<ImageName>.png` is still required for older clients and the object palette.
	 */
	readonly Layers?: readonly ChatRoomMapLayer[];
	/**
	 * Where admins can put a decal on the object, in pixels of its image: `[left, top, width, height]`.
	 * The decal is fitted and centered in it, and turns and sizes with the object. Any decal of {@link AssetGetDecals} can go there.
	 */
	readonly DecalArea?: RectTuple;
}

/**
 * A layer of a map object, loaded from `<ImageName>_<Name>.png`, or from the plain `<ImageName>.png` when its name is empty.
 * Colorable layers must be grayscale images.
 */
type ChatRoomMapLayer = {
	Name: string;
	IsColorable: true;
	/** The color of the layer when an admin didn't color it */
	DefaultColor: HexColor;
} | {
	Name: string;
	IsColorable: false;
};

/** A layer of a map object that admins can color */
type ChatRoomMapColorableLayer = Extract<ChatRoomMapLayer, { IsColorable: true }>;

/** {@link MapDoodadIsEffect}  */
interface ChatRoomMapEffectStaticLighting extends ChatRoomMapDoodad {
	readonly Type: "StaticLighting";
	readonly TypeId: 1,
	/**
	 * R [0; 255], G [0; 255], B [0; 255], A [0.0; 1.0]
	 */
	readonly Color: [r: number, g: number, b: number, a: number];
}

type ChatRoomMapObjectConfig = ChatRoomMapSignObjectConfig | ChatRoomMapTeleporterObjectConfig | ChatRoomMapTetherObjectConfig

interface ChatRoomMapSignObjectConfig {
	Type: "Sign";
	Text: string;
}

interface ChatRoomMapTeleporterObjectConfig {
	Type: "Teleporter";
	Destination?: ChatRoomMapPos;
	Color?: HexColor;
	/** Characters can stand together on the pad and the tiles around it */
	Shared?: boolean;
}

/** Makes the object a tether point */
interface ChatRoomMapTetherObjectConfig {
	Type: "Tether";
}

/** A leash tied to a tether point on the map */
interface ChatRoomMapTether {
	/** The position of the tether point */
	Position: ChatRoomMapPos;
	/** The member who tied the leash */
	MemberNumber: number;
}

/** A color format copied from a map object, which can be pasted on other objects with the same ID */
interface ChatRoomMapColorFormat {
	ObjectID: number;
	Colors: NonNullable<ChatRoomMapObjectSettings["Colors"]>;
}

/**
 * A union of all effect types.
 */
type ChatRoomMapEffect = ChatRoomMapEffectStaticLighting;

interface ChatRoomMapMovement {
	X: number;
	Y: number;
	Direction: "West" | "East" | "North" | "South";
	TimeStart: number;
	TimeEnd: number;
}

type ChatRoomMapState =
	| "BronzeKey"
	| "SilverKey"
	| "GoldKey"
;

// #endregion

// #region shop

/** The current shop mode */
type ShopMode = "Buy" | "Sell" | "Preview" | "Color" | "Extended" | "Layering";

/** The current dressing state of the preview character */
type ShopClothesMode = "Clothes" | "Underwear" | "Cosplay" | "Nude";

/** The currently active dropdown menu */
type ShopDropdownState = "None" | "Group" | "Pose";

interface ShopScreenFunctions extends Omit<Partial<ScreenFunctions>, "Draw"> {
	Draw(...coords: RectTuple): void,
	/** Coordinates associated with a particular to-be drawn/clicked element */
	Coords: RectTuple,
	/** A set of shop modes for which the screen functions must be active */
	Mode: Set<ShopMode>,
}

interface ShopItem {
	/** The underlying asset */
	readonly Asset: Asset,
	/** The assets sorting priority within the asset list; lower values take priority */
	readonly SortPriority: number,
	/** Whether the player is forbidden to buy the item */
	readonly CannotBuy: boolean,
	/** Whether an item should never be able to be sold */
	readonly NeverSell: boolean,
	/** Whether the asset can be bought; `false` implies that it can be sold */
	Buy: boolean,
}

// #endregion

// #region Introduction

type IntroductionJobType =
	| "DomKidnap"
	| "DomPuppy"
	| "SubDojo"
	| "SubSearch"
	| "DomLock"
	| "SubActivity"
	| "DomTrainer"
	| "SubMaid"
;

type IntroductionRescueJobType =
	| "LatexWoman"
	| "Newcomer"
	| "MaidFight"
	| "SalesWoman"
;

// #endregion Introduction

// #region MaidQuarters

type MaidQuartersMissionType = "ShibariDojo" | "IntroductionClass" | "Shop" | "Gambling" | "Prison";

// #endregion

// #region Stable

type StableFeeType = "PonyExam" | "TrainPony" | "TrainerExam" | "BecomeTrainer" | "WhiskeyRounds";

type StableActivity = "Stand" | "Trot" | "Gallop" | "Passage" | "Pirouette";

type StableProgressType = "Carriage" | "Treadmill" | "Toyhorse";

// #endregion

// #region layering

interface LayeringExitOptions {
	screen?: string;
	callback?: (C: Character, item: Item) => void;
}

/** Various display options for the layering screen */
interface LayeringDisplay extends Rect {
	/** The gap between buttons */
	buttonGap: number;
}

// #endregion

declare namespace Item {
	interface Options {
		/** The color of the item */
		color?: Readonly<ItemColor>;
		difficulty?: number;
		craft?: Readonly<CraftingPartialItem>;
		property?: Readonly<ItemProperties>;
	}
}

type CachedImageState = 'uncached' | 'loading' | 'loaded' | 'failed';

declare namespace ImageCache {
	/**
	 * How an ImageCache turns bytes into a payload, and how it frees that payload.
	 */
	interface Options<T> {
		/** Decode fetched bytes into the in-memory payload. */
		decode(blob: Blob): T | Promise<T>;
		/** Release a payload that is no longer stored. */
		dispose?(data: T): void;
	}
}

/**
 * A cached image whose data is guaranteed to be available.
 */
interface LoadedCachedImage<T extends { width: number, height: number }> extends CachedImage<T> {
	data: T;
}

type ScreenCheckCallback = (module: ModuleType, screen: ScreenName) => boolean;
