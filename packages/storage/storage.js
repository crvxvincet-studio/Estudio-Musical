// packages/storage/storage.js
// Gestión Apple-First de memoria: IndexedDB (datos), localStorage (solo preferencias mínimas), OPFS (archivos grandes) y cuota.

const DB_NAME = "espacio-musical-db";
const DB_VERSION = 1;

export function safeSavePref(key, value) {
  try { localStorage.setItem("espacio_musical_" + key, JSON.stringify(value)); } catch (_) {}
}

export function safeLoadPref(key, fallback = null) {
  try {
    const raw = localStorage.getItem("espacio_musical_" + key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (_) { return fallback; }
}

export function openAppDB() {
  return new Promise((resolve, reject) => {
    if (!("indexedDB" in window)) return reject(new Error("IndexedDB no disponible"));
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = (e) => {
      const db = e.target.result;
      if (!db.objectStoreNames.contains("scores")) db.createObjectStore("scores", { keyPath: "id" });
      if (!db.objectStoreNames.contains("z12_sessions")) db.createObjectStore("z12_sessions", { keyPath: "id" });
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export async function saveScore(scoreObj) {
  const db = await openAppDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction("scores", "readwrite");
    tx.objectStore("scores").put(scoreObj);
    tx.oncomplete = () => resolve(true);
    tx.onerror = () => reject(tx.error);
  });
}

export async function getStorageEstimate() {
  if (navigator.storage && navigator.storage.estimate) {
    const { usage = 0, quota = 0 } = await navigator.storage.estimate();
    return { usage, quota, usageMB: (usage / 1048576).toFixed(2), quotaMB: (quota / 1048576).toFixed(0) };
  }
  return null;
}

export async function requestPersistentStorage() {
  if (navigator.storage && navigator.storage.persist) {
    try { return await navigator.storage.persist(); } catch (_) { return false; }
  }
  return false;
}

export async function getOpfsRoot() {
  if (navigator.storage && navigator.storage.getDirectory) {
    try { return await navigator.storage.getDirectory(); } catch (_) { return null; }
  }
  return null;
}
