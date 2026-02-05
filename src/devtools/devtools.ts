import { createApp } from "vue";
import App from "./App.vue";

chrome.devtools.panels.create(
  "NeoDev", // Title
  "public/logo.png", // Icon path (optional)
  "src/devtools/index.html", // HTML page for the panel UI
  function (panel) {
    const initialState = chrome;
    console.log("DevTools panel created", panel, initialState);
    // Optional: code to run when the panel is created
  },
);
chrome.devtools.panels.elements.createSidebarPane(
  "My Sidebar",
  function (sidebar) {
    // sidebar initialization code here
    sidebar.setObject({ some_data: "Some data to show" });
  },
);
chrome.devtools.panels.elements.onSelectionChanged.addListener(function () {
  console.log("Element selection changed", chrome.devtools.panels.elements);
});

createApp(App).mount("#neo-dev");
