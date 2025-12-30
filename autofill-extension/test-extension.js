// Quick test script - paste this in browser console on the PTC application page
// This will help diagnose why fields aren't being filled

console.log("=== EXTENSION DIAGNOSTIC TEST ===");

// Test 1: Check if extension is accessible
console.log("\n1. Testing chrome.runtime access...");
if (typeof chrome !== 'undefined' && chrome.runtime) {
  console.log("✅ Chrome extension API available");
} else {
  console.log("❌ Chrome extension API NOT available");
}

// Test 2: Check data.json loading
console.log("\n2. Testing data.json loading...");
fetch(chrome.runtime.getURL("data.json"))
  .then(res => {
    console.log("Response status:", res.status);
    return res.json();
  })
  .then(data => {
    console.log("✅ Data loaded successfully:", data);
  })
  .catch(err => {
    console.error("❌ Failed to load data.json:", err);
  });

// Test 3: Check form fields
console.log("\n3. Checking form fields...");
const inputs = document.querySelectorAll("input, select, textarea");
console.log(`Found ${inputs.length} form elements`);

if (inputs.length > 0) {
  console.log("\nFirst 10 fields:");
  Array.from(inputs).slice(0, 10).forEach((el, i) => {
    console.log(`${i + 1}. ${el.tagName} - name: "${el.name}", id: "${el.id}", placeholder: "${el.placeholder}", type: "${el.type}", value: "${el.value}"`);
  });
} else {
  console.log("⚠️ No form fields found! The form might not be loaded yet.");
}

// Test 4: Check labels
console.log("\n4. Checking labels...");
const labels = document.querySelectorAll("label");
console.log(`Found ${labels.length} labels`);

if (labels.length > 0) {
  console.log("\nFirst 10 labels:");
  Array.from(labels).slice(0, 10).forEach((el, i) => {
    console.log(`${i + 1}. Text: "${el.textContent.trim()}", for: "${el.getAttribute('for')}"`);
  });
}

// Test 5: Check URL
console.log("\n5. Checking URL...");
console.log("Current URL:", window.location.href);
if (window.location.href.includes("eightfold.ai/careers/apply")) {
  console.log("✅ URL matches expected pattern");
} else {
  console.log("⚠️ URL doesn't match expected pattern (eightfold.ai/careers/apply)");
}

// Test 6: Try to fill a field manually
console.log("\n6. Testing manual field fill...");
const testInput = document.querySelector('input[type="text"], input[type="email"], input:not([type])');
if (testInput) {
  console.log("Found test input:", testInput);
  const oldValue = testInput.value;
  testInput.value = "TEST_VALUE";
  testInput.dispatchEvent(new Event("input", { bubbles: true }));
  testInput.dispatchEvent(new Event("change", { bubbles: true }));
  console.log("✅ Test fill successful. Field value:", testInput.value);
  testInput.value = oldValue; // Restore
} else {
  console.log("⚠️ No suitable test input found");
}

console.log("\n=== DIAGNOSTIC TEST COMPLETE ===");
console.log("Share these results to help debug the issue.");

