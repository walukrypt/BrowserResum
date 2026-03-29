chrome.runtime.onInstalled.addListener(() => {
  console.log("BrowserResume installed");
});

chrome.history.onVisited.addListener((historyItem) => {
  // For demo, you can console.log or send to a simple endpoint
  console.log("Visited:", historyItem.url);
  // In a real version, you could store recent items and have a button to "Send to AI"
});