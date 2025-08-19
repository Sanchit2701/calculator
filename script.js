let display = document.getElementById("display");

function handleInput(key) {
  if (key === "C" || key === "Escape") {
    display.innerText = "0";
  } 
  else if (key === "=" || key === "Enter") {
    try {
      display.innerText = eval(display.innerText);
    } catch {
      display.innerText = "Error";
    }
  } 
  else if (key === "Backspace") {
    display.innerText = display.innerText.length > 1 
      ? display.innerText.slice(0, -1) 
      : "0";
  }
  else {
    if (display.innerText === "0") {
      display.innerText = key;
    } else {
      display.innerText += key;
    }
  }
}

// Mouse clicks
document.querySelectorAll("button").forEach(button => {
  button.addEventListener("click", () => {
    let key = button.getAttribute("data-keyvalue");
    handleInput(key);
  });
});

// Keyboard input
document.addEventListener("keydown", (e) => {
  let allowedKeys = /[0-9+\-*/.]/;
  console.log(`Key pressed: ${e.key}`); // Debugging line
  
  if (allowedKeys.test(e.key) || ["Enter", "=", "Escape", "Backspace"].includes(e.key)) {
    e.preventDefault(); // stop default browser actions
    handleInput(e.key);
  }
});
