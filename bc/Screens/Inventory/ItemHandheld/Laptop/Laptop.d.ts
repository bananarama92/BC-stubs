declare const LaptopStickerSlots: {
    name: string;
    key: string;
    x: number;
    y: number;
}[];
declare const LaptopShirtDecalBounds: number[][];
declare const LaptopShirtDecalCount: number;
declare const LaptopExtraDecals: {
    name: string;
    scale: number;
    preview: string;
}[];
/** @type {{ name: string, bounds: [number, number, number, number], version?: string, preview?: string }[]} */
declare const LaptopClothingDecals: {
    name: string;
    bounds: [number, number, number, number];
    version?: string;
    preview?: string;
}[];
declare const LaptopExtraDecalStart: number;
declare const LaptopDecalCount: number;
/** @param {number} decal */
declare function LaptopStickerPreviewPath(decal: number): string;
/** @param {number} decal */
declare function LaptopStickerLabel(decal: number): string;
/**
 * Returns the image drawn on the lid for a sticker. Laptop-only stickers are found by name, so adding a clothing decal doesn't shift them.
 * @param {number} decal
 * @returns {string}
 */
declare function LaptopStickerImagePath(decal: number): string;
/**
 * Characters to redraw once a sticker image loads, by image URL. Sticker paths don't trigger the usual asset redraw.
 * @type {Map<string, Set<Character>>}
 */
declare const LaptopStickerLoads: Map<string, Set<Character>>;
/** @type {ExtendedItemScriptHookCallbacks.PublishAction<ModularItemData, ModularItemOption>} */
declare function InventoryItemHandheldLaptopPublishActionHook(data: ModularItemData, originalFunction: ((C: Character, item: Item, newOption: ModularItemOption, previousOption: ModularItemOption) => void) | null, C: Character, item: Item, newOption: ModularItemOption, previousOption: ModularItemOption): void;
type LaptopPoint = {
    x: number;
    y: number;
};
/** @typedef {{ x: number, y: number }} LaptopPoint */
/**
 * Where the lid sits in each laptop sprite, and how tall the sticker canvas is for it.
 * The closed sprite shows the lid turned a quarter-turn counterclockwise.
 * Yoked uses the same art whether the laptop is open or closed.
 * @type {Record<"Open" | "Closed" | "Yoked", { canvasHeight: number, quarterTurn: boolean, topLeft: LaptopPoint, topRight: LaptopPoint, bottomLeft: LaptopPoint, bottomRight: LaptopPoint }>}
 */
declare const LaptopLids: Record<"Open" | "Closed" | "Yoked", {
    canvasHeight: number;
    quarterTurn: boolean;
    topLeft: LaptopPoint;
    topRight: LaptopPoint;
    bottomLeft: LaptopPoint;
    bottomRight: LaptopPoint;
}>;
/** Size of the open lid in pixels. Sticker offsets are measured against it, so they follow the lid when it closes. */
declare const LaptopLidSize: {
    width: number;
    height: number;
};
/** How far the corner slots sit from the lid center, as a share of the lid size. */
declare const LaptopStickerSlotSpacing = 0.26;
/** Largest box a sticker is fitted into before its own scale is applied. */
declare const LaptopStickerMaxSize: {
    width: number;
    height: number;
};
/**
 * Returns the point a given share of the way from one point to another.
 * @param {LaptopPoint} from
 * @param {LaptopPoint} to
 * @param {number} amount - 0 returns `from`, 1 returns `to`
 * @returns {LaptopPoint}
 */
declare function LaptopLerpPoint(from: LaptopPoint, to: LaptopPoint, amount: number): LaptopPoint;
/**
 * Finds a spot on the lid in the sprite, along with the lid's width and height directions there.
 * @param {typeof LaptopLids.Open} lid
 * @param {number} u - Position from the lid's left edge (0) to its right edge (1)
 * @param {number} v - Position from the lid's top edge (0) to its bottom edge (1)
 * @returns {{ center: LaptopPoint, across: LaptopPoint, down: LaptopPoint }}
 */
declare function LaptopLidSpot(lid: typeof LaptopLids.Open, u: number, v: number): {
    center: LaptopPoint;
    across: LaptopPoint;
    down: LaptopPoint;
};
/**
 * Draws the chosen sticker of a `StickerN` layer onto the lid, skewed to match the lid's angle in the sprite.
 * @type {ExtendedItemScriptHookCallbacks.AfterDraw<ModularItemData>}
 */
declare function AssetsItemHandheldLaptopAfterDrawHook(data: ModularItemData, originalFunction: ((drawData: DynamicDrawingData<AnimationPersistentData>) => void) | null, { C, A, X, Y, L, Pose, Property, AlphaMasks, Transforms, drawCanvas, drawCanvasBlink }: DynamicDrawingData<AnimationPersistentData>): void;
