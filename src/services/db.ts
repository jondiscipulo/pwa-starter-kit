// src/services/db.ts
import { openDB } from "idb"

export const dbPromise = openDB("app-db", 1, {
    upgrade(db) {
        db.createObjectStore("products", { keyPath: "id" })
        db.createObjectStore("syncQueue", { keyPath: "id", autoIncrement: true })
    }
})