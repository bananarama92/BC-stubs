type DirectedGraphVertex<T extends string> = {
    /**
     * The vertex
     */
    vertex: T;
    /**
     * The index
     */
    index?: number;
    /**
     * The link
     */
    lowLink?: number;
    /**
     * The stack
     */
    onStack?: boolean;
};
/**
 * @template {string} T
 * @typedef DirectedGraphVertex
 * @property {T} vertex The vertex
 * @property {number} [index] The index
 * @property {number} [lowLink] The link
 * @property {boolean} [onStack] The stack
 */
/**
 * A class representing a directed graph. The graph consists of string nodes, and edges defined by string to/from
 * 2-tuples
 * @template {string} T
 */
declare class DirectedGraph<T extends string> {
    #private;
    vertices: readonly T[];
    size: number;
    edges: readonly (readonly [T, T])[];
    adjacencyList: Record<T, T[]>;
    /**
     * @param {readonly T[]} vertices
     * @param {readonly (readonly [T, T])[]} edges
     */
    constructor(vertices: readonly T[], edges: readonly (readonly [T, T])[]);
    /**
     * Constructs and sets the adjacency list for this graph based on its edge definitions
     * @returns {Record<T, T[]>} - The adjacency list for the graph
     */
    buildAdjacencyList(): Record<T, T[]>;
    /**
     * Creates a new subgraph of this graph by removing a given vertex, along with all edges attached to that vertex
     * @param {T} vertex - The vertex to remove
     * @returns {DirectedGraph<T>} - The subgraph of this graph obtained by removing the given vertex and all attached
     * edges
     */
    removeVertex(vertex: T): DirectedGraph<T>;
    /**
     * Creates a new subgraph of this graph by keeping only the given vertices and any edges between them
     * @param {T[]} vertices - The vertices to keep
     * @returns {DirectedGraph<T>} - The subgraph of this graph obtained by only keeping the given vertices and any edges
     * between them
     */
    subgraphFromVertices(vertices: T[]): DirectedGraph<T>;
    /**
     * Calculates the strongly connected components of the graph using Tarjan's strongly connected components algorithm.
     * See https://en.wikipedia.org/wiki/Tarjan%27s_strongly_connected_components_algorithm
     * @returns {T[][]} - An array containing the strongly connected components of this graph, each represented as
     * an array of vertex numbers
     */
    getStronglyConnectedComponents(): T[][];
    /**
     * Finds all simple cycles in this graph using Johnson's algorithm (see https://epubs.siam.org/doi/10.1137/0204007)
     * @returns {T[][]}
     */
    findCycles(): T[][];
    /**
     * Return the heads of the graph: all vertices that do not direct _to_ another vertex.
     * @param {null | readonly T[]} [startingNodes] If provided, only includes those tails that connect to the passed nodes; indirect or otherwise
     * @returns {Set<T>}
     */
    getHeads(startingNodes?: null | readonly T[]): Set<T>;
    /**
     * Return the tails of the graph: all vertices that are not directed _from_ another vertex.
     * @param {null | readonly T[]} [startingNodes] If provided, only includes those tails that connect to the passed nodes; indirect or otherwise
     * @returns {Set<T>}
     */
    getTails(startingNodes?: null | readonly T[]): Set<T>;
}
