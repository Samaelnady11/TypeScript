export declare class Storage<T> {
    private items;
    addItem(item: T): void;
    removeItem(item: T): boolean;
    getAllItems(): T[];
}
