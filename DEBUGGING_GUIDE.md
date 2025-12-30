# Debugging Guide - Extension Not Filling Fields

If the extension is not filling fields, follow these steps to diagnose the issue:

## Step 1: Check Extension is Loaded

1. Go to `chrome://extensions`
2. Make sure the extension is enabled
3. Check for any errors (red error messages)
4. Click "Reload" on the extension

## Step 2: Check Background Script

1. On the extensions page, click "service worker" (or "Inspect views: service worker")
2. This opens the background script console
3. Click the extension icon
4. You should see:
   - "Background service worker loaded"
   - "Extension icon clicked, tab URL: ..."
   - "PTC Eightfold page detected, injecting content script..."
   - "Content script injected successfully"

**If you see errors here**, the background script has issues.

## Step 3: Check Content Script

1. Open the PTC application page: `https://ptc.eightfold.ai/careers/apply?pid=137477695724`
2. Press `F12` to open DevTools
3. Go to the **Console** tab
4. Click the extension icon
5. You should see:
   - "🚀 Starting autofill process..."
   - "📍 Current URL: ..."
   - "✅ Page ready, loading data..."
   - "✅ Data loaded successfully: {...}"
   - "🔍 Scanning for form fields..."
   - "📋 Found X form elements on page"
   - "Available fields: [...]"
   - "Filling: First Name"
   - "✅ Filled: ..." or "Field not found: ..."

## Step 4: Check What Fields Are Available

In the browser console, you should see:
```
📋 Found X form elements on page
Available fields: [...]
```

This shows what fields the extension can see. If it shows 0 fields, the form might not be loaded yet.

## Step 5: Common Issues and Solutions

### Issue: "Failed to load data.json"
**Solution**: 
- Check that `data.json` exists in the `autofill-extension` folder
- Reload the extension
- Check `manifest.json` has `web_accessible_resources` configured

### Issue: "No fields found" or "Found 0 form elements"
**Possible causes**:
1. **Form not loaded yet**: Wait a few seconds and try again
2. **Wrong page**: Make sure you're on the application page (URL contains "eightfold.ai/careers/apply")
3. **Form uses iframes**: The form might be in an iframe (check console for iframe warnings)

**Solution**: 
- Wait 5-10 seconds after page loads
- Try clicking the extension icon again
- Check if the form is in an iframe (inspect the page)

### Issue: "Field not found" for all fields
**Possible causes**:
1. Form uses different field names/IDs
2. Form is dynamically generated with different selectors
3. Form uses custom components

**Solution**:
1. Inspect the form fields (right-click → Inspect)
2. Check the actual `name`, `id`, `placeholder` attributes
3. Update the selectors in `content.js` to match

### Issue: Extension icon click does nothing
**Possible causes**:
1. Service worker not running
2. Extension not loaded properly
3. URL doesn't match

**Solution**:
1. Reload the extension
2. Check service worker console for errors
3. Make sure URL contains "eightfold.ai/careers/apply"

## Step 6: Manual Field Inspection

To see what fields are actually on the page, run this in the browser console:

```javascript
// See all inputs
Array.from(document.querySelectorAll("input, select, textarea")).forEach((el, i) => {
  console.log(`${i}: ${el.tagName} - name: "${el.name}", id: "${el.id}", placeholder: "${el.placeholder}", type: "${el.type}"`);
});

// See all labels
Array.from(document.querySelectorAll("label")).forEach((el, i) => {
  console.log(`${i}: Label text: "${el.textContent.trim()}", for: "${el.getAttribute('for')}"`);
});
```

This will show you exactly what fields exist and their attributes.

## Step 7: Test Data Loading

To verify data.json is loading, run this in the console:

```javascript
fetch(chrome.runtime.getURL("data.json"))
  .then(res => res.json())
  .then(data => console.log("Data loaded:", data))
  .catch(err => console.error("Failed to load:", err));
```

## Step 8: Enable Verbose Logging

The extension already logs extensively. Check the console for:
- ✅ = Success
- ⚠️ = Warning (field not found, but continuing)
- ❌ = Error (something failed)

## Still Not Working?

If after following these steps it still doesn't work:

1. **Share the console output** - Copy all console messages
2. **Share the field inspection results** - Run the manual inspection code above
3. **Check the actual form HTML** - Right-click a form field → Inspect → Share the HTML

The extension uses multiple fallback methods to find fields, so if none work, the form structure might be very different from expected.

