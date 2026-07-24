chrome.runtime.onInstalled.addListener(() => {
  console.log("Students Buddy Extension Installed!");
});

function notify(message) {
  chrome.notifications.create({
    type: "basic",
    iconUrl: "icons/icon.png",
    title: "Students Buddy Reminder",
    message: message
  });
}
