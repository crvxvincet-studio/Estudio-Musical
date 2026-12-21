// packages/broadcast/bus.js
// Comunicación robusta entre pestañas (BroadcastChannel + fallback localStorage/polling para Safari <=15.3)
// y recepción de mensajes desde el Service Worker vía postMessage.
import { safeSavePref, safeLoadPref } from "../storage/storage.js";

export function createSyncBus(channelName, onMessage) {
  let bc = null;
  let pollTimer = null;
  let lastStamp = 0;

  if ("BroadcastChannel" in window) {
    try {
      bc = new BroadcastChannel(channelName);
      bc.onmessage = (ev) => onMessage(ev.data);
    } catch (_) { bc = null; }
  }

  if (!bc) {
    pollTimer = setInterval(() => {
      const data = safeLoadPref("sync_" + channelName, null);
      if (data && data.ts > lastStamp) {
        lastStamp = data.ts;
        onMessage(data);
      }
    }, 500);
  }

  const swHandler = (ev) => {
    if (ev.data && ev.data.source === "service-worker") onMessage(ev.data);
  };
  if (navigator.serviceWorker) {
    navigator.serviceWorker.addEventListener("message", swHandler);
  }

  return {
    send(payload) {
      const msg = { ...payload, ts: Date.now() };
      lastStamp = msg.ts;
      if (bc) { try { bc.postMessage(msg); } catch (_) {} }
      safeSavePref("sync_" + channelName, msg);
    },
    close() {
      if (bc) { try { bc.close(); } catch (_) {} }
      if (pollTimer) clearInterval(pollTimer);
      if (navigator.serviceWorker) {
        navigator.serviceWorker.removeEventListener("message", swHandler);
      }
    },
    mode: bc ? "BroadcastChannel" : "localStorage+polling"
  };
}
