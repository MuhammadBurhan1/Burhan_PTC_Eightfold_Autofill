// Log when service worker starts
console.log("Background service worker loaded");

chrome.action.onClicked.addListener(async (tab) => {
  console.log("Extension icon clicked, tab URL:", tab.url);
  
  if (tab.url && tab.url.includes("eightfold.ai/careers/apply")) {
    console.log("PTC Eightfold page detected, injecting content script...");
    try {
      await chrome.scripting.executeScript({
        target: { tabId: tab.id },
        files: ["content.js"]
      });
      console.log("Content script injected successfully");
    } catch (error) {
      console.error("Failed to inject content script:", error);
      // Try to show error to user
      try {
        await chrome.scripting.executeScript({
          target: { tabId: tab.id },
          func: () => alert("Failed to run autofill: " + error.message)
        });
      } catch (e) {
        console.error("Could not show error alert:", e);
      }
    }
  } else {
    console.log("Not a PTC Eightfold page, showing alert...");
    try {
      await chrome.scripting.executeScript({
        target: { tabId: tab.id },
        func: () => alert("Please open a PTC Eightfold application page.")
      });
      console.log("Alert shown successfully");
    } catch (error) {
      console.error("Failed to show alert:", error);
      console.error("Error details:", error.message);
    }
  }
});

