function postAnnouncement() {
  const input = document.getElementById("messageInput");
  const outputBox = document.getElementById("outputBox");

  const message = input.value.trim();

  if (message !== "") {
    outputBox.innerText = message;
  } else {
    outputBox.innerText = "Please type a message first!";
  }
}
