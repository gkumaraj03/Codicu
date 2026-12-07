
const button = document.getElementById("generateBtn");

button.addEventListener("click", function () {
  const prompt = document.getElementById("prompt").value.trim();
  const style = document.getElementById("style").value;
  const status = document.getElementById("status");

  if (!prompt) {
    status.textContent = "Please enter an image prompt.";
    return;
  }

  status.textContent =
    "Your prompt is ready. AI image generation API is not connected yet.";

  console.log("Prompt:", prompt);
  console.log("Style:", style);
});
