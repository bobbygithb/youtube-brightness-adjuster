// Listen for messages from popup
chrome.runtime.onMessage.addListener((message) => {
  if (message.type === "SET_BRIGHTNESS") {
    document.documentElement.style.filter = `brightness(${message.value})`;
  }
});