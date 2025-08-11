function getHighestScore(callback) {
  chrome.storage.local.get(["highestScore"], (result) => {
        callback(result.highestScore || 0);
  }
  );
}

function setHighestScore(newScore) {
    getHighestScore((currentHighest) => {
        if (newScore > currentHighest) {
            chrome.storage.local.set({ highestScore: newScore }, () => {
            });
        }
    });
}

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.action === "updateScore") {
        setHighestScore(message.score);
        sendResponse({ status: "Score updated" });
    } else if (message.action === "getHighestScore") {
        getHighestScore((score) => sendResponse({ highestScore: score }));
        return true; // Required for async response
    }
});

let currentState = { key: "value", isPaused: true };

chrome.runtime.onSuspend.addListener(() => {
    chrome.storage.local.set({ savedState: currentState }, () => {
        console.log("State saved before suspension.");
    });
});

chrome.runtime.onStartup.addListener(() => {
    chrome.storage.local.get("savedState", (data) => {
        if (data.savedState) {
            currentState = data.savedState;
            console.log("State restored:", currentState);
        }
    });
});