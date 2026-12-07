import * as SQLite from 'expo-sqlite';

const dbPromise = SQLite.openDatabaseAsync('sooner.db');

// Create the database table
export async function initializeDatabase() {
    const db = await dbPromise;

    await db.execAsync(`
        CREATE TABLE IF NOT EXISTS items (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL
        );
    `);
}

// Save a new item
export async function addItem(name) {
    const db = await dbPromise;

    await db.runAsync(
        'INSERT INTO items (name) VALUES (?)',
        name
    );
}

// Retrieve all saved items
export async function getItems() {
    const db = await dbPromise;

    return await db.getAllAsync(
        'SELECT * FROM items ORDER BY id DESC'
    );
}

// Update an existing item
export async function updateItem(id, name) {
    const db = await dbPromise;

    await db.runAsync(
        'UPDATE items SET name = ? WHERE id = ?',
        name,
        id
    );
}

// Delete an item
export async function deleteItem(id) {
    const db = await dbPromise;

    await db.runAsync(
        'DELETE FROM items WHERE id = ?',
        id
    );
}