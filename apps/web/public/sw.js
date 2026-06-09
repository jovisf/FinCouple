const CACHE_NAME = "fincouple-static-cache-v1";
const AVATAR_CACHE_NAME = "fincouple-avatar-cache-v1";
const DB_NAME = "fincouple-offline-db";
const DB_VERSION = 1;
const STORE_NAME = "expense-sync-queue";

// Helper to open IndexedDB
function openDB() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = (event) => {
      const db = event.target.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: "id" });
      }
    };
    request.onsuccess = (event) => resolve(event.target.result);
    request.onerror = (event) => reject(event.target.error);
  });
}

// Queue an expense for syncing
async function queueExpense(expense) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, "readwrite");
    const store = transaction.objectStore(STORE_NAME);
    const request = store.put(expense);
    request.onsuccess = () => resolve();
    request.onerror = (event) => reject(event.target.error);
  });
}

// Retrieve all queued expenses
async function getQueuedExpenses() {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, "readonly");
    const store = transaction.objectStore(STORE_NAME);
    const request = store.getAll();
    request.onsuccess = (event) => resolve(event.target.result);
    request.onerror = (event) => reject(event.target.error);
  });
}

// Delete a synced expense from queue
async function clearQueuedExpense(id) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, "readwrite");
    const store = transaction.objectStore(STORE_NAME);
    const request = store.delete(id);
    request.onsuccess = () => resolve();
    request.onerror = (event) => reject(event.target.error);
  });
}

// Sync process
async function syncExpenses() {
  console.log("[Service Worker] Checking for offline expenses to sync...");
  let expenses;
  try {
    expenses = await getQueuedExpenses();
  } catch (err) {
    console.error("[Service Worker] Failed to read IndexedDB:", err);
    return;
  }

  if (!expenses || expenses.length === 0) {
    console.log("[Service Worker] No offline expenses queued.");
    return;
  }

  console.log(`[Service Worker] Syncing ${expenses.length} offline expense(s)...`);

  for (const expense of expenses) {
    try {
      const response = await fetch("/api/transactions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(expense.data),
      });

      if (response.ok) {
        await clearQueuedExpense(expense.id);
        console.log(`[Service Worker] Successfully synced expense: ${expense.id}`);
      } else {
        console.warn(`[Service Worker] Sync failed for expense ${expense.id}:`, response.statusText);
      }
    } catch (error) {
      console.error(`[Service Worker] Network error syncing expense ${expense.id}:`, error);
      break; // Stop syncing remaining items if we are still offline
    }
  }
}

// Installation
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll([
        "/",
        "/favicon.ico",
      ]);
    })
  );
  self.skipWaiting();
});

// Activation
self.addEventListener("activate", (event) => {
  event.waitUntil(
    self.clients.claim().then(() => syncExpenses())
  );
});

// Fetch Interceptor
self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);

  // 1. Avatar assets (URL contains "avatar")
  if (url.pathname.includes("avatar") || url.href.includes("avatar")) {
    event.respondWith(
      caches.open(AVATAR_CACHE_NAME).then(async (cache) => {
        const cachedResponse = await cache.match(event.request);
        const fetchPromise = fetch(event.request)
          .then((networkResponse) => {
            if (networkResponse && networkResponse.status === 200) {
              cache.put(event.request, networkResponse.clone());
            }
            return networkResponse;
          })
          .catch((err) => {
            console.warn("[Service Worker] Fetch failed for avatar, serving from cache.", err);
          });
        return cachedResponse || fetchPromise;
      })
    );
    return;
  }

  // 2. Intercept offline expense logging (/api/transactions or /api/expenses)
  const isTransactionPost =
    event.request.method === "POST" &&
    (url.pathname.endsWith("/api/transactions") ||
      url.pathname.endsWith("/api/expenses") ||
      url.pathname.includes("/api/transactions") ||
      url.pathname.includes("/api/expenses"));

  if (isTransactionPost) {
    event.respondWith(
      fetch(event.request.clone()).catch(async (error) => {
        console.log("[Service Worker] Network request failed. Storing transaction offline...");
        try {
          const body = await event.request.clone().json();
          const id = "offline_" + Date.now();
          await queueExpense({
            id,
            data: body,
            timestamp: new Date().toISOString(),
          });

          // Request a Background Sync if supported
          if ("sync" in self.registration) {
            await self.registration.sync.register("sync-expenses");
          }

          return new Response(
            JSON.stringify({
              success: true,
              offline: true,
              message: "Offline: logged transaction locally. Will sync when connection is restored.",
              id,
            }),
            {
              status: 202,
              headers: { "Content-Type": "application/json" },
            }
          );
        } catch (queueError) {
          console.error("[Service Worker] Failed to store offline transaction:", queueError);
          return new Response(
            JSON.stringify({
              success: false,
              error: "Offline, and failed to save transaction locally.",
            }),
            {
              status: 503,
              headers: { "Content-Type": "application/json" },
            }
          );
        }
      })
    );
    return;
  }

  // 3. Default asset caching (GET requests)
  if (event.request.method === "GET") {
    event.respondWith(
      caches.match(event.request).then((response) => {
        return response || fetch(event.request);
      })
    );
  }
});

// Background Sync
self.addEventListener("sync", (event) => {
  if (event.tag === "sync-expenses") {
    event.waitUntil(syncExpenses());
  }
});

// Push/Message Event for manual synchronization trigger
self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SYNC_NOW") {
    event.waitUntil(syncExpenses());
  }
});
