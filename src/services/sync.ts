// src/services/sync.ts
import { dbPromise } from "./db"

export async function queueAction(action: any) {
    const db = await dbPromise
    await db.add("syncQueue", action)
}

export async function processQueue() {
    const db = await dbPromise
    const all = await db.getAll("syncQueue")

    for (const item of all) {
        try {
            // send to server
            await fetch("/api/sync", {
                method: "POST",
                body: JSON.stringify(item)
            })

            await db.delete("syncQueue", item.id)
        } catch (e) {
            console.log("retry later")
        }
    }
}