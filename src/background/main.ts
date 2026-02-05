// A simple service worker for your extension
chrome.runtime.onInstalled.addListener(() => {
  console.log("Extension installed!");
});

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  console.log("Received message:", message);
  sendResponse({ status: "ok" });
});

// Global error handler for uncaught errors in the service worker
self.addEventListener("error", (event) => {
  console.error("Uncaught error in service worker:", event.message);
});
