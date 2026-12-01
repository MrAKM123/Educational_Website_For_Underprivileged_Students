function sendMessage() {
  var messageInput = document.getElementById('message-input');
  var fileInput = document.getElementById('file-input');
  var chatBox = document.getElementById('chat-box');

  var message = messageInput.value.trim();
  var file = fileInput.files[0];

  if (message === '' && !file) {
    alert('Please enter a message or upload a screenshot.');
    return;
  }

  var messageElement = document.createElement('div');
  messageElement.textContent = message;

  if (file) {
    var reader = new FileReader();
    reader.onload = function(event) {
      var imageElement = document.createElement('img');
      imageElement.src = event.target.result;
      messageElement.appendChild(imageElement);
      chatBox.appendChild(messageElement);
    };
    reader.readAsDataURL(file);
  } else {
    chatBox.appendChild(messageElement);
  }

  messageInput.value = '';
  fileInput.value = '';
}
