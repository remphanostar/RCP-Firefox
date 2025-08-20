// Replace all chrome.* with browser.*
browser.contextMenus.create({
  id: "rcp-context-menu",
  title: "Save to RCP",
  contexts: ["selection"]
});

browser.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === "rcp-context-menu") {
    const selectedText = info.selectionText;
    if (selectedText) {
      // Store the selected text
      browser.storage.local.set({ lastSelectedText: selectedText }, () => {
        // Open popup
        browser.browserAction.openPopup();
      });
    }
  }
});

// Handle messages from content scripts
browser.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "getFolders") {
    browser.storage.local.get("folders", (result) => {
      sendResponse({ folders: result.folders || [] });
    });
    return true; // Required for async response
  }
  
  if (request.action === "getTheme") {
    browser.storage.local.get("isDarkMode", (result) => {
      sendResponse({ isDarkMode: result.isDarkMode || false });
    });
    return true;
  }
  
  return false;
});