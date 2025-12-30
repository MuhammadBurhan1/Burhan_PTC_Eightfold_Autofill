// utils.js

// Fill text / email / phone inputs
function fillInput(selector, value) {
  const el = document.querySelector(selector);
  if (!el || value === undefined || value === null) return;

  el.focus();
  el.value = value;
  el.dispatchEvent(new Event("input", { bubbles: true }));
  el.dispatchEvent(new Event("change", { bubbles: true }));
}

// Click radio buttons / options by visible text (Yes, No, LinkedIn, etc.)
function clickByText(text) {
  if (!text) return;

  const elements = [...document.querySelectorAll("label, span, div, button")];
  const match = elements.find(el =>
    el.innerText &&
    el.innerText.trim().toLowerCase() === text.toString().toLowerCase()
  );

  if (match) match.click();
}

// Click the "Next" button on each step
function clickNext() {
  const buttons = [...document.querySelectorAll("button")];
  const nextBtn = buttons.find(btn =>
    btn.innerText &&
    btn.innerText.toLowerCase().includes("next")
  );

  if (nextBtn) nextBtn.click();
}
