/** @type {AssetOverride} */
declare const AssetOverride: AssetOverride;
/** @type {Asset[]} */
declare var Asset: Asset[];
/** @type {AssetGroup[]} */
declare var AssetGroup: AssetGroup[];
/** @type {Map<AssetFullPath, Asset>} */
declare var AssetMap: Map<AssetFullPath, Asset>;
/** @type {Map<AssetGroupName, AssetGroup>} */
declare var AssetGroupMap: Map<AssetGroupName, AssetGroup>;
/** @type {Map<string, Asset[]>} */
declare var AssetBuyGroupMap: Map<string, Asset[]>;
/** @type {Pose[]} */
declare var Pose: Pose[];
/** A record mapping pose names to their respective {@link Pose}. */
declare var PoseRecord: Record<AssetPoseName, Pose>;
/**
 * A record mapping pose categories to sorting priorities.
 *
 * Used for prioritising certain poses over others in {@link CommonDrawResolveAssetPose},
 * a process required due to BC's lack of pose combinatorics support.
 * @satisfies {Record<AssetPoseCategory, number>}
 */
declare const PoseCategoryPriority: {
    BodyAddon: number;
    BodyLower: number;
    BodyFull: number;
    BodyHands: number;
    BodyUpper: number;
};
/** @type {Map<AssetGroupName, AssetGroup[]>} */
declare var AssetActivityMirrorGroups: Map<AssetGroupName, AssetGroup[]>;
/**
 * A record mapping all {@link Asset.IsLock} asset names to their respective assets.
 * @type {Record<AssetLockType, Asset>}
 */
declare const AssetLocks: Record<AssetLockType, Asset>;
/** Special values for {@link AssetDefinition.PoseMapping} for hiding or using pose-agnostic assets. */
declare const PoseType: {
    /**
     * Ensures that the asset is hidden for a specific pose.
     * Supercedes the old `HideForPose` property.
     */
    readonly HIDE: "Hide";
    /**
     * Ensures that the default (pose-agnostic) asset used for a particular pose.
     * Supercedes the old `AllowPose` property.
     */
    readonly DEFAULT: "";
};
/**
 * Adds a new asset group to the main list
 * @param {IAssetFamily} Family
 * @param {AssetGroupDefinition} GroupDef
 * @returns {AssetGroup}
 */
declare function AssetGroupAdd(Family: IAssetFamily, GroupDef: AssetGroupDefinition): AssetGroup;
/**
 * Parse the passed {@link AssetDefinition.Top} and Left values
 * @param {undefined | TopLeft.Definition} value
 * @param {number | TopLeft.Data} fallback
 * @returns {TopLeft.Data}
 */
declare function AssetParseTopLeft(value: undefined | TopLeft.Definition, fallback: number | TopLeft.Data): TopLeft.Data;
/**
 * Parse the passed item-left {@link ItemPropertiesConfig["DrawingTop"]} and DrawingLeft values
 * @param {TopLeft.ItemDefinition} value
 * @param {null | string} [propName] The name of the underlying property for the purpose of error reporting
 * @returns {undefined | TopLeft.ItemData}
 */
declare function ItemParseTopLeft(value: TopLeft.ItemDefinition, propName?: null | string): undefined | TopLeft.ItemData;
/**
 * Collects the group equivalence classes defined by the MirrorActivitiesFrom property into a map for easy access to
 * mirror group sets (i.e. all groups that are mirror activities from, or are mirrored by, each other).
 * @param {AssetGroup} group - The group to register
 */
declare function AssetActivityMirrorGroupSet(group: AssetGroup): void;
/**
 * Validate the name of a group, asset or layer.
 * @template {string | null} T
 * @param {T} name The name in question
 * @param {string} errMsgSuffix A suffix for any potential error messages
 * @returns {T}
 */
declare function AssetParseName<T extends string | null>(name: T, errMsgSuffix: string): T;
/**
 * Adds a new asset to the main list
 * @param {AssetGroup} Group
 * @param {AssetDefinition} AssetDef
 * @param {ExtendedItemMainConfig} ExtendedConfig
 * @param {AssetGroupDefinition} GroupDef
 * @returns {Asset} - The created asset
 */
declare function AssetAdd(Group: AssetGroup, AssetDef: AssetDefinition, ExtendedConfig: ExtendedItemMainConfig, GroupDef: AssetGroupDefinition): Asset;
/**
 * Automatically generated pose-related asset prerequisites
 * @param {Partial<Pick<Asset, "AllowActivePose" | "SetPose" | "Prerequisite" | "Effect">>} asset The asset or any other object with the expected asset interface subset
 * @returns {{ Prerequisite?: AssetPrerequisite[], AllowActivePose?: AssetPoseName[], SetPose?: AssetPoseName[] }} The newly generated prerequisites
 */
declare function AssetParsePosePrerequisite({ SetPose, AllowActivePose, Effect, Prerequisite, }: Partial<Pick<Asset, "AllowActivePose" | "SetPose" | "Prerequisite" | "Effect">>): {
    Prerequisite?: AssetPrerequisite[];
    AllowActivePose?: AssetPoseName[];
    SetPose?: AssetPoseName[];
};
type AssetCopyConfigValidator<T> = (config: T, superConfig: T, key: string, superKey: string) => boolean;
/**
 * @template T
 * @param config The config
 * @param superConfig The super config
 * @param key A human-readable identifier for `config`
 * @param superKey A human-readable identifier for `superConfig`
 * @returns `true` if the validation failed and `false` otherwise
 * @typedef {(config: T, superConfig: T, key: string, superKey: string) => boolean} AssetCopyConfigValidator
 */
/**
 * Namespace for resolving `CopyConfig` fields in (extended) asset configs.
 * @namespace
 */
declare var AssetResolveCopyConfig: {
    /**
     * Take an (ordered) list of `CopyConfig`-referenced configs and group them all together in a `BuyGroup`.
     * The buygroup's name will either be extracted from the configs if present, or alternatively use the `Name` of the top-most config.
     * @param {readonly { BuyGroup?: string, Value?: number, Name?: string }[]} configList
     */
    _AssignBuyGroup: (configList: readonly {
        BuyGroup?: string;
        Value?: number;
        Name?: string;
    }[]) => void;
    /**
     * Merge the passed config with all it's to-be copied super configs (per its `CopyConfig` settings)
     * @template {{ CopyConfig?: { GroupName?: AssetGroupName, AssetName: AssetName }, BuyGroup?: string, Value?: number, Name?: string }} T
     * @param {T} config - The (extended) asset config
     * @param {AssetName} assetName - The name of the corresponding asset
     * @param {AssetGroupName} groupName - The name of the corresponding asset group
     * @param {Partial<Record<AssetGroupName, Partial<Record<AssetName, T>>>>} configRecord - A (nested) record containing the configs of all assets
     * @param {string} configType - The name of the config type. Used for error reporting
     * @param {null | AssetCopyConfigValidator<T>} configValidator - An optional validator for comparing the config with its to-be copied counterpart(s)
     * @param {boolean} setBuyGroup - Whether to automatically assign a buygroup to the config and, if required, all `CopyConfig`-referenced super configs
     * @returns {null | T} - The original config merged with its to-be copied super configs. Returns `null` if an error is encountered.
     */
    _Resolve: <T extends {
        CopyConfig?: {
            GroupName?: AssetGroupName;
            AssetName: AssetName;
        };
        BuyGroup?: string;
        Value?: number;
        Name?: string;
    }>(config: T, assetName: AssetName, groupName: AssetGroupName, configRecord: Partial<Record<AssetGroupName, Partial<Record<AssetName, T>>>>, configType: string, configValidator?: null | AssetCopyConfigValidator<T>, setBuyGroup?: boolean) => null | T;
    /**
     * Validator for extended item configs
     * @type {AssetCopyConfigValidator<AssetArchetypeConfig>}
     */
    _ExtendedValidator: AssetCopyConfigValidator<AssetArchetypeConfig>;
    /**
     * Construct the items asset config, merging via {@link AssetDefinition.CopyConfig} if required.
     * @param {AssetDefinition} assetDef - The asset definition
     * @param {AssetGroupName} groupName - The name of the asset group
     * @param {Partial<Record<AssetGroupName, Record<AssetName, AssetDefinition>>>} assetRecord - A record containg all asset definitions
     * @returns {null | AssetDefinition} - The oiginally passed base item configuration.
     * Returns `null` insstead if an error was encountered.
     */
    AssetDefinition: (assetDef: AssetDefinition, groupName: AssetGroupName, assetRecord: Partial<Record<AssetGroupName, Record<AssetName, AssetDefinition>>>) => null | AssetDefinition;
    /**
     * Construct the items extended item config, merging via {@link AssetArchetypeConfig.CopyConfig} if required.
     * @param {Asset} asset - The asset to configure
     * @param {AssetArchetypeConfig} config - The extended item configuration of the base item
     * @param {ExtendedItemMainConfig} extendedConfig - The extended item configuration object for the asset's family
     * @returns {null | AssetArchetypeConfig} - The oiginally passed base item configuration.
     * Returns `null` instead if an error was encountered.
     */
    ExtendedItemConfig: (asset: Asset, config: AssetArchetypeConfig, extendedConfig: ExtendedItemMainConfig) => null | AssetArchetypeConfig;
};
/**
 * Constructs extended item functions for an asset, if extended item configuration exists for the asset.
 * Updates the passed config inplace if {@link ExtendedItem.CopyConfig} is present.
 * @param {Asset} A - The asset to configure
 * @param {AssetArchetypeConfig} baseConfig - The extended item configuration of the base item
 * @param {ExtendedItemMainConfig} extendedConfig - The extended item configuration object for the asset's family
 * @param {null | ExtendedItemOption} parentOption
 * @param {boolean} createCallbacks
 * @returns {null | AssetArchetypeData} - The extended itemdata or `null` if an error was encoutered
 */
declare function AssetBuildExtended(A: Asset, baseConfig: AssetArchetypeConfig, extendedConfig: ExtendedItemMainConfig, parentOption?: null | ExtendedItemOption, createCallbacks?: boolean): null | AssetArchetypeData;
/**
 * Finds the extended item configuration for the provided group and asset name, if any exists
 * @param {ExtendedItemMainConfig} ExtendedConfig - The full extended item configuration object
 * @param {AssetGroupName} GroupName - The name of the asset group to find extended configuration for
 * @param {AssetName} AssetName - The name of the asset to find extended configuration fo
 * @returns {AssetArchetypeConfig | undefined} - The extended asset configuration object for the specified asset, if
 * any exists, or undefined otherwise
 */
declare function AssetFindExtendedConfig(ExtendedConfig: ExtendedItemMainConfig, GroupName: AssetGroupName, AssetName: AssetName): AssetArchetypeConfig | undefined;
/**
 * Maps a layer definition to a drawable layer object
 * @param {AssetLayerDefinition} Layer - The raw layer definition
 * @param {Asset} A - The built asset
 * @param {number} I - The index of the layer within the asset
 * @param {AssetDefinition} AssetDef - The definition for the built asset
 * @param {AssetGroupDefinition} GroupDef - The definition for the built asset's group
 * @returns {AssetLayer} - A Layer object representing the drawable properties of the given layer
 */
declare function AssetMapLayer(Layer: AssetLayerDefinition, A: Asset, I: number, AssetDef: AssetDefinition, GroupDef: AssetGroupDefinition): AssetLayer;
/**
 *
 * @param {null | undefined | AssetPoseMapping} poseMapping
 * @param {AssetPoseMapping} superPoseMapping
 * @param {boolean} inheritFields
 * @returns {AssetPoseMapping}
 */
declare function AssetParsePoseMapping(poseMapping: null | undefined | AssetPoseMapping, superPoseMapping: AssetPoseMapping, inheritFields?: boolean): AssetPoseMapping;
/**
 * @param {AllowTypes.Definition} allowTypes
 * @returns {AllowTypes.Data}
 */
declare function AssetParseAllowTypes(allowTypes: AllowTypes.Definition): AllowTypes.Data;
/**
 * Parse the passed {@link AssetDefinition.ParentGroup}.
 * @param {AssetDefinition["ParentGroup"]} parentGroup - The to-be parsed parent group value
 * @param {ParentGroup.Data} superParentGroup - The parsed parent group value of the layer's/asset's super-asset/group
 * @returns {ParentGroup.Data} - The parsed parent group value
 */
declare function AssetParseParentGroup(parentGroup: AssetDefinition["ParentGroup"], superParentGroup: ParentGroup.Data): ParentGroup.Data;
/**
 * Parses and validates asset's opacity
 * @param {number|undefined} opacity
 * @param {number} min - The minimum opacity
 * @param {number} max - The maximum opacity
 * @returns {number}
 */
declare function AssetParseOpacity(opacity: number | undefined, min?: number, max?: number): number;
/**
 * Parse the passed alpha mask definitions.
 * @param {undefined | Alpha.Definition[]} alphaDef The unparsed alpha mask definition
 * @param {null | string} warningPrefix - A prefix to-be prepended to any warning messages
 * @returns {null | Alpha.Data[]} The parsed alpha mask data
 */
declare function AssetParseAlpha(alphaDef: undefined | Alpha.Definition[], warningPrefix?: null | string): null | Alpha.Data[];
/**
 * Parse the passed layers alpha mask definitions.
 * @param {AssetLayerDefinition} Layer - The raw layer definition
 * @param {AssetDefinition} NewAsset - The raw asset definition
 * @param {number} I - The index of the layer within its asset
 * @returns {Alpha.Data[]} - a list of alpha mask data for the layer
 */
declare function AssetParseLayerAlpha(Layer: AssetLayerDefinition, NewAsset: AssetDefinition, I: number): Alpha.Data[];
/**
 * Assigns color indices to the layers of an asset. These determine which colors get applied to the layer. Also adds
 * a count of colorable layers to the asset definition.
 * @param {Mutable<Asset>} A - The built asset
 * @returns {void} - Nothing
 */
declare function AssetAssignColorIndices(A: Mutable<Asset>): void;
/**
 * Parse a layer's {@link AssetLayerDefinition.Color} preset list.
 * @param {BCColor} fillValue The group's first {@link AssetGroup.ColorSchema} entry
 * @param {(readonly BCColor[]) | undefined} color
 * @returns {BCColor[]}
 */
declare function AssetParseLayerColor(fillValue: BCColor, color: (readonly BCColor[]) | undefined): BCColor[];
/**
 * Generate the asset's DefaultColor list from its layers.
 * @param {Mutable<Asset>} A
 * @returns {void}
 */
declare function AssetAssignDefaultColor(A: Mutable<Asset>): void;
/**
 * Builds the asset description from the CSV file
 * @param {IAssetFamily} Family
 * @param {string[][]} CSV
 */
declare function AssetBuildDescription(Family: IAssetFamily, CSV: string[][]): void;
/**
 * Loads the description of the assets in a specific language
 * @param {IAssetFamily} Family The asset family to load the description for
 */
declare function AssetLoadDescription(Family: IAssetFamily): Promise<void>;
/**
 * Loads a specific asset file
 * @param {readonly AssetGroupDefinition[]} Groups
 * @param {IAssetFamily} Family
 * @param {ExtendedItemMainConfig} ExtendedConfig
 */
declare function AssetLoad(Groups: readonly AssetGroupDefinition[], Family: IAssetFamily, ExtendedConfig: ExtendedItemMainConfig): void;
declare function AssetLoadAll(): void;
/**
 * Gets a specific asset by family/group/name
 * @param {IAssetFamily} Family - The family to search in (Ignored until other family is added)
 * @param {AssetGroupName} Group - Name of the group of the searched asset
 * @param {AssetName} Name - Name of the searched asset
 * @returns {Asset | null}
 */
declare function AssetGet(Family: IAssetFamily, Group: AssetGroupName, Name: AssetName): Asset | null;
/**
 * Gets all activities on a family and name
 * @param {IAssetFamily} family - The family to search in
 * @returns {Activity[]}
 */
declare function AssetAllActivities(family: IAssetFamily): Activity[];
/**
 * Gets an activity asset by family and name
 * @param {IAssetFamily} family - The family to search in
 * @param {string} name - Name of activity to search for
 * @returns {Activity | null}
 */
declare function AssetGetActivity(family: IAssetFamily, name: string): Activity | null;
/**
 * Get the list of all activities on a group for a given family.
 *
 * @description Note that this just returns activities as defined, no checks are
 * actually done on whether the activity makes sense.
 *
 * @param {IAssetFamily} family
 * @param {AssetGroupName} groupname
 * @param {"self" | "other" | "any"} onSelf
 * @returns {Activity[]}
 */
declare function AssetActivitiesForGroup(family: IAssetFamily, groupname: AssetGroupName, onSelf?: "self" | "other" | "any"): Activity[];
/**
 * Gets all fetishes for a family
 * @param {IAssetFamily} family - The family to search in
 * @returns {Fetish[]}
 */
declare function AssetAllFetishes(family: IAssetFamily): Fetish[];
/**
 * Gets an activity asset by family and name
 * @param {IAssetFamily} family - The family to search in
 * @param {FetishName} name - Name of fetish to search for
 * @returns {Fetish|null}
 */
declare function AssetGetFetish(family: IAssetFamily, name: FetishName): Fetish | null;
/**
 * Gets an asset group by the asset family name and group name
 * @template {AssetGroupName} T
 * @param {IAssetFamily} Family - The asset family that the group belongs to (Ignored until other family is added)
 * @param {T} Group - The name of the asset group to find
 * @returns {AssetGroupMapping[T] | null} - The asset group matching the provided family and group name
 */
declare function AssetGroupGet<T extends AssetGroupName>(Family: IAssetFamily, Group: T): AssetGroupMapping[T] | null;
/**
 * Gets the decals other items can show, like the seat of the Bar Stool or map objects with a {@link ChatRoomMapObject.DecalArea}:
 * every single-image asset of the `Decals` group, so new decals show up on them without any change.
 * Items that save a decal by its position in this list need new decals appended at the end of the group.
 * @param {IAssetFamily} [family]
 * @returns {Asset[]} - Empty until the `Decals` group has loaded
 */
declare function AssetGetDecals(family?: IAssetFamily): Asset[];
/**
 * Check whether a group can be hidden through the item visibility settings
 * @param {AssetGroup} group
 */
declare function AssetGroupIsHideable(group: AssetGroup): boolean;
/**
 * Utility function for retrieving the preview image directory path for an asset
 * @param {Asset} A - The asset whose preview path to retrieve
 * @returns {string} - The path to the asset's preview image directory
 */
declare function AssetGetPreviewPath(A: Asset): string;
/**
 * Utility function for retrieving the base path of an asset's inventory directory, where extended item scripts are
 * held
 * @param {Asset} A - The asset whose inventory path to retrieve
 * @returns {string} - The path to the asset's inventory directory
 */
declare function AssetGetInventoryPath(A: Asset): string;
/**
 * Sort a list of asset layers for the {@link Character.AppearanceLayers } property.
 * Performs an inplace update of the passed array and then returns it.
 * @param {AssetLayer[]} layers - The to-be sorted asset layers
 * @returns {AssetLayer[]} - The newly sorted asset layers
 */
declare function AssetLayerSort(layers: AssetLayer[]): AssetLayer[];
declare const AssetStringsPath = "Assets/AssetStrings.csv";
/**
 * Get the translated string for an asset-specific message
 * @param {string} msg
 * @returns {string}
 */
declare function AssetTextGet(msg: string): string;
/**
 * Validates that the InventoryID is setup properly in the Female3DCG assets.
 * Launched each time the game is started for assets maker to apply corrections.
 * @param {boolean} [debugHoles] When set, also compare unused IDs from 100 through the highest allocated InventoryID against the known gaps. Defaults to false.
 * @returns {string[]} Messages describing each problem. Empty when every ID is valid.
 */
declare function AssetInventoryIDValidate(debugHoles?: boolean): string[];
declare function AssetLoadCheckActivities(): void;
/**
 * Returns the complete list of character-appropriate assets
 * @param {Character} char
 */
declare function AssetGetAllAppearanceForCharacter(char: Character): Map<AssetGroupBodyName, Asset[]>;
/**
 * Return all entries in `list` that are absent from `referenceList`
 * @param {readonly RemoveOnItemRemove[]} list
 * @param {readonly RemoveOnItemRemove[]} referenceList
 * @returns {RemoveOnItemRemove[]}
 */
declare function AssetGetRemoveOnItemRemoveDiff(list: readonly RemoveOnItemRemove[], referenceList: readonly RemoveOnItemRemove[]): RemoveOnItemRemove[];
