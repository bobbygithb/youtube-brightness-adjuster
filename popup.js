const slider = document.getElementById("brightness");
const resetBtn = document.getElementById("reset");
const valueText = document.getElementById("valueText");

function sendBrightness(value) {
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    chrome.tabs.sendMessage(tabs[0].id, {
      type: "SET_BRIGHTNESS",
      value: value
    });
  });
}

// Slider movement
slider.addEventListener("input", () => {
  const percent = slider.value;
  const brightnessValue = percent / 100;

  valueText.textContent = percent + "%"; // 🔥 THIS updates text
  sendBrightness(brightnessValue);
});

// Reset button
resetBtn.addEventListener("click", () => {
  slider.value = 100;
  valueText.textContent = "100%";
  sendBrightness(1);
});