/************ utils.js code START ************/
function fillInput(selector, value) {
  if (!value && value !== 0 && value !== false) return;
  
  const el = document.querySelector(selector);
  if (!el) {
    console.log(`Field not found: ${selector}`);
    return false;
  }

  try {
  el.focus();
  el.value = value;
  el.dispatchEvent(new Event("input", { bubbles: true }));
  el.dispatchEvent(new Event("change", { bubbles: true }));
    console.log(`✅ Filled: ${selector} = ${value}`);
    return true;
  } catch (error) {
    console.error(`Error filling ${selector}:`, error);
    return false;
  }
}

function fillInputByLabel(labelText, value) {
  if (!value && value !== 0 && value !== false) return false;
  
  const labels = Array.from(document.querySelectorAll("label"));
  const label = labels.find(l => 
    l.textContent && l.textContent.toLowerCase().includes(labelText.toLowerCase())
  );
  
  if (label) {
    const input = label.querySelector("input, textarea") || 
                  document.querySelector(`#${label.getAttribute("for")}`) ||
                  label.nextElementSibling?.querySelector("input, textarea") ||
                  label.parentElement?.querySelector("input, textarea");
    
    if (input) {
      try {
        input.focus();
        input.value = value;
        input.dispatchEvent(new Event("input", { bubbles: true }));
        input.dispatchEvent(new Event("change", { bubbles: true }));
        console.log(`✅ Filled by label "${labelText}": ${value}`);
        return true;
      } catch (error) {
        console.error(`Error filling by label "${labelText}":`, error);
      }
    }
  }
  return false;
}

function fillInputByPlaceholder(placeholderText, value) {
  if (!value && value !== 0 && value !== false) return false;
  
  const inputs = Array.from(document.querySelectorAll("input, textarea"));
  const input = inputs.find(inp => {
    const placeholder = (inp.placeholder || "").toLowerCase();
    return placeholder.includes(placeholderText.toLowerCase());
  });
  
  if (input) {
    try {
      input.focus();
      input.value = value;
      input.dispatchEvent(new Event("input", { bubbles: true }));
      input.dispatchEvent(new Event("change", { bubbles: true }));
      console.log(`✅ Filled by placeholder "${placeholderText}": ${value}`);
      return true;
    } catch (error) {
      console.error(`Error filling by placeholder "${placeholderText}":`, error);
    }
  }
  return false;
}

function clickByText(text) {
  if (!text) return false;

  const elements = [...document.querySelectorAll("label, span, div, button, a, li")];
  const match = elements.find(el => {
    const textContent = el.innerText || el.textContent || "";
    return textContent.trim().toLowerCase() === text.toString().toLowerCase() ||
           textContent.trim().toLowerCase().includes(text.toString().toLowerCase());
  });

  if (match) {
    try {
      match.click();
      console.log(`✅ Clicked: "${text}"`);
      return true;
    } catch (error) {
      console.error(`Error clicking "${text}":`, error);
    }
  } else {
    console.log(`⚠️ Could not find element with text: "${text}"`);
  }
  return false;
}

function selectOption(selectSelector, value, selectElement = null) {
  if (!value) return false;
  
  const select = selectElement || document.querySelector(selectSelector);
  if (!select || select.tagName !== "SELECT") return false;
  
  try {
    const valueLower = value.toString().toLowerCase().trim();
    
    // Create value variations for common cases based on data.json values
    const valueVariations = [valueLower, value]; // Include original case
    
    // Country variations (data.json: "United States")
    if (valueLower === "united states" || valueLower === "usa" || valueLower === "us" || 
        valueLower === "+1" || valueLower === "1") {
      valueVariations.push(
        "united states", "United States", "UNITED STATES",
        "usa", "USA", "U.S.A.", "U.S.A",
        "us", "US", "U.S.", "U.S",
        "united states of america", "United States of America",
        "united states (usa)", "United States (USA)",
        "+1", "1"
      );
    }
    
    // Disability Status variations (data.json: "No")
    if (valueLower === "no") {
      valueVariations.push("no", "No", "NO", "i do not have a disability", "i don't have a disability", 
                          "I do not have a disability", "I don't have a disability", "none", "not applicable", 
                          "no, i don't have a disability", "No, I don't have a disability");
    }
    if (valueLower === "yes") {
      valueVariations.push("yes", "Yes", "YES", "i have a disability", "yes, i have a disability",
                          "I have a disability", "Yes, I have a disability");
    }
    
    // Remote Work Preference variations (data.json: "hybrid")
    if (valueLower === "hybrid") {
      valueVariations.push("hybrid", "Hybrid", "HYBRID", "hybrid work", "hybrid remote", 
                          "hybrid (part remote, part office)", "Hybrid (2-3 days in office)", 
                          "Hybrid (2-3 days in office)", "hybrid (2-3 days in office)");
    }
    if (valueLower === "remote") {
      valueVariations.push("remote", "Remote", "REMOTE", "remote work", "fully remote", "remote only",
                          "Remote only", "Fully remote");
    }
    if (valueLower === "onsite" || valueLower === "on-site") {
      valueVariations.push("onsite", "On-site", "on-site", "On-Site", "onsite work");
    }
    
    // Willing to Relocate (data.json: true = "Yes", false = "No")
    if (valueLower === "yes") {
      valueVariations.push("yes", "Yes", "YES", "open to relocation", "Open to relocation", "willing to relocate");
    }
    if (valueLower === "no") {
      valueVariations.push("no", "No", "NO", "not open to relocation", "Not open to relocation", "not willing to relocate");
    }
    
    // Try exact value match first (case-sensitive)
    if (select.value === value) {
      select.dispatchEvent(new Event("change", { bubbles: true }));
      select.dispatchEvent(new Event("input", { bubbles: true }));
      console.log(`✅ Selected (exact): ${selectSelector || 'select'} = ${value}`);
      return true;
    }
    
    // Try exact value match (case-insensitive)
    const options = Array.from(select.options);
    const exactMatch = options.find(opt => {
      const optValue = (opt.value || "").trim();
      const optText = (opt.text || opt.textContent || "").trim();
      return optValue.toLowerCase() === valueLower || optText.toLowerCase() === valueLower;
    });
    
    if (exactMatch) {
      select.value = exactMatch.value;
      select.dispatchEvent(new Event("change", { bubbles: true }));
      select.dispatchEvent(new Event("input", { bubbles: true }));
      console.log(`✅ Selected (exact match): ${selectSelector || 'select'} = ${value} (option: "${exactMatch.text}")`);
      return true;
    }
    
    // Try variations (partial matches)
    for (const variation of valueVariations) {
      const variationLower = variation.toString().toLowerCase().trim();
      const option = options.find(opt => {
        const optValue = (opt.value || "").toLowerCase().trim();
        const optText = (opt.text || opt.textContent || "").toLowerCase().trim();
        
        // Exact match
        if (optValue === variationLower || optText === variationLower) return true;
        
        // Contains match (but be careful - "no" shouldn't match "not")
        if (variationLower.length >= 3 && (optText.includes(variationLower) || variationLower.includes(optText))) {
          // Make sure it's not a false positive (e.g., "no" matching "not")
          if (variationLower === "no" && optText.startsWith("not")) return false;
          if (variationLower === "yes" && optText.startsWith("not")) return false;
          return true;
        }
        
        // Starts with match for longer values
        if (variationLower.length >= 4 && (optText.startsWith(variationLower) || variationLower.startsWith(optText))) {
          return true;
        }
        
        return false;
      });
      
      if (option) {
        select.value = option.value;
        select.dispatchEvent(new Event("change", { bubbles: true }));
        select.dispatchEvent(new Event("input", { bubbles: true }));
        console.log(`✅ Selected (variation): ${selectSelector || 'select'} = ${value} (matched "${variation}" to option: "${option.text}")`);
        return true;
      }
    }
    
    // Log available options for debugging
    if (options.length > 0 && options.length < 20) {
      console.log(`⚠️ Could not match "${value}" in select. Available options:`, 
                  Array.from(options).slice(0, 10).map(o => `"${o.text}"`).join(', '));
    }
    
    return false;
  } catch (error) {
    console.error(`Error selecting ${selectSelector}:`, error);
    return false;
  }
}

function selectByLabel(labelText, value) {
  if (!value) return false;
  
  const labels = Array.from(document.querySelectorAll("label"));
  const label = labels.find(l => 
    l.textContent && l.textContent.toLowerCase().includes(labelText.toLowerCase())
  );
  
  if (label) {
    const select = label.querySelector("select") || 
                   document.querySelector(`#${label.getAttribute("for")}`) ||
                   label.nextElementSibling?.querySelector("select");
    
    if (select && select.tagName === "SELECT") {
      return selectOption(null, value, select);
    }
  }
  return false;
}


function clickNext() {
  const buttons = [...document.querySelectorAll("button, a[role='button']")];
  const nextBtn = buttons.find(btn => {
    const text = (btn.innerText || btn.textContent || "").toLowerCase();
    return text.includes("next") || text.includes("continue") || 
           btn.getAttribute("aria-label")?.toLowerCase().includes("next");
  });

  if (nextBtn) {
    try {
      nextBtn.click();
      console.log("✅ Clicked Next button");
      return true;
    } catch (error) {
      console.error("Error clicking Next:", error);
    }
  } else {
    console.log("⚠️ Next button not found");
  }
  return false;
}
/************ utils.js code END ************/


(async function () {
  console.log("🚀 Starting autofill process...");
  console.log("📍 Current URL:", window.location.href);

  // Wait for page to be ready
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const waitForElement = (selector, timeout = 5000) => {
    return new Promise((resolve) => {
      const startTime = Date.now();
      const check = () => {
        const element = document.querySelector(selector);
        if (element) {
          resolve(element);
        } else if (Date.now() - startTime < timeout) {
          setTimeout(check, 100);
        } else {
          resolve(null);
        }
      };
      check();
    });
  };
  
  // Wait a bit for page to load
  await wait(1000);
  console.log("✅ Page ready, loading data...");
  
  try {
  const data = await fetch(chrome.runtime.getURL("data.json"))
      .then(res => {
        if (!res.ok) throw new Error(`Failed to load data.json: ${res.status}`);
        return res.json();
      });
    
    console.log("✅ Data loaded successfully:", data);

    async function fillCustomDropdown(labelText, value) {
      if (!value) return false;
      
      // Normalize value for matching
      const valueLower = value.toString().toLowerCase().trim();
      const valueVariations = [valueLower];
      
      // Add common variations
      if (valueLower === "united states" || valueLower === "usa" || valueLower === "us") {
        valueVariations.push("united states", "usa", "us", "united states of america");
      }
      if (valueLower === "no") {
        valueVariations.push("no", "i do not have a disability", "i don't have a disability", "none", "not applicable");
      }
      if (valueLower === "yes") {
        valueVariations.push("yes", "i have a disability", "yes, i have a disability");
      }
      if (valueLower === "hybrid") {
        valueVariations.push("hybrid", "hybrid work", "hybrid remote");
      }
      if (valueLower === "remote") {
        valueVariations.push("remote", "remote work", "fully remote");
      }
      
      const labels = Array.from(document.querySelectorAll("label"));
      const label = labels.find(l => {
        const labelText_lower = (l.textContent || "").toLowerCase();
        return labelText_lower.includes(labelText.toLowerCase());
      });
      
      // If no label found, try searching more broadly
      let searchContainers = [];
      if (label) {
        searchContainers.push(
          label.parentElement,
          label.closest('div, form, fieldset, section'),
          label.nextElementSibling,
          label.parentElement?.parentElement
        );
      }
      // Also search the entire form/document for dropdowns near text matching the label
      const allTextElements = Array.from(document.querySelectorAll('*'));
      const textMatch = allTextElements.find(el => {
        const text = (el.textContent || "").toLowerCase();
        return text.includes(labelText.toLowerCase()) && text.length < 100;
      });
      if (textMatch) {
        searchContainers.push(
          textMatch.parentElement,
          textMatch.closest('div, form, fieldset, section'),
          textMatch.nextElementSibling
        );
      }
      
      // Try various dropdown patterns
      const dropdownSelectors = [
        'select',
        '[role="combobox"]',
        '[role="listbox"]',
        'button[aria-haspopup="listbox"]',
        'div[aria-haspopup="listbox"]',
        '[class*="select"]',
        '[class*="dropdown"]',
        '[class*="Select"]',
        '[class*="Dropdown"]',
        '.dropdown',
        'input[readonly]', // Some dropdowns use readonly inputs
        '[data-testid*="select"]',
        '[data-testid*="dropdown"]'
      ];
      
      // Search in containers first, then globally
      const searchAreas = [...searchContainers.filter(c => c), document.body];
      
      for (const container of searchAreas) {
        for (const selector of dropdownSelectors) {
          try {
            const dropdown = container.querySelector?.(selector);
            
            if (!dropdown) continue;
            
            // If it's a standard select, use selectOption with variations
            if (dropdown.tagName === "SELECT") {
              for (const variation of valueVariations) {
                if (selectOption(null, variation, dropdown)) {
                  console.log(`✅ Custom dropdown (select) filled: ${labelText} = ${value} (matched: ${variation})`);
                  return true;
                }
              }
              continue;
            }
            
            // For custom dropdowns, try to open and select
            // Try clicking the dropdown itself or its parent
            const clickTarget = dropdown.querySelector('button, div[tabindex], input') || dropdown;
            
            // Scroll into view and click
            clickTarget.scrollIntoView({ behavior: 'smooth', block: 'center' });
            await wait(200);
            clickTarget.click();
            await wait(600); // Wait longer for dropdown to open
            
            // Try multiple times to find options (they might appear with delay)
            for (let attempt = 0; attempt < 3; attempt++) {
              const allOptions = document.querySelectorAll(
                '[role="option"], .option, [class*="option"], [class*="Option"], ' +
                'li[role="option"], div[role="option"], ' +
                '[data-testid*="option"], [data-option], ' +
                'li:not([role="none"]), div[tabindex]:not([tabindex="-1"])'
              );
              
              // Try to find matching option
              for (const opt of Array.from(allOptions)) {
                const optText = (opt.textContent || opt.innerText || opt.getAttribute('aria-label') || opt.getAttribute('title') || "").trim().toLowerCase();
                
                // Check against all value variations
                for (const variation of valueVariations) {
                  if (optText === variation || 
                      optText.includes(variation) || 
                      variation.includes(optText) ||
                      (variation.length > 3 && optText.startsWith(variation.substring(0, 3)))) {
                    // Found a match!
                    opt.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    await wait(100);
                    opt.click();
                    await wait(300);
                    console.log(`✅ Custom dropdown filled: ${labelText} = ${value} (matched: ${variation})`);
                    return true;
                  }
                }
              }
              
              // If no match found, wait a bit more and try again
              if (attempt < 2) {
                await wait(300);
              }
            }
            
            // If dropdown is open, try to close it by clicking outside or pressing Escape
            try {
              document.body.click();
              await wait(100);
            } catch (e) {}
            
          } catch (e) {
            console.log(`⚠️ Error with custom dropdown (${selector}): ${e.message}`);
          }
        }
      }
      
      return false;
    }

    // Diagnostic function to find all dropdowns on the page
    function diagnoseDropdowns() {
      console.log("🔬 DIAGNOSTIC: Searching for all dropdowns...");
      
      // Find all selects
      const selects = document.querySelectorAll("select");
      console.log(`📊 Found ${selects.length} <select> elements:`);
      selects.forEach((sel, i) => {
        const label = Array.from(document.querySelectorAll("label")).find(l => 
          l.getAttribute('for') === sel.id || l.textContent.toLowerCase().includes('disability') || 
          l.textContent.toLowerCase().includes('country') || l.textContent.toLowerCase().includes('relocate') ||
          l.textContent.toLowerCase().includes('remote')
        );
        console.log(`  ${i + 1}. Select - name: "${sel.name}", id: "${sel.id}", options: ${sel.options.length}, label: "${label?.textContent?.trim() || 'none'}"`);
        if (sel.options.length > 0 && sel.options.length < 20) {
          console.log(`     Options: ${Array.from(sel.options).slice(0, 5).map(o => o.text).join(', ')}...`);
        }
      });
      
      // Find all custom dropdowns
      const customDropdowns = document.querySelectorAll('[role="combobox"], [role="listbox"], [class*="select"], [class*="dropdown"], [class*="Select"], [class*="Dropdown"]');
      console.log(`📊 Found ${customDropdowns.length} custom dropdown elements`);
      customDropdowns.forEach((dd, i) => {
        const text = (dd.textContent || "").substring(0, 50);
        console.log(`  ${i + 1}. ${dd.tagName} - class: "${dd.className}", text: "${text}..."`);
      });
      
      // Find all labels related to our target fields
      const allLabels = Array.from(document.querySelectorAll("label, span, div, p, h1, h2, h3, h4, h5, h6"));
      const relevantLabels = allLabels.filter(l => {
        const text = (l.textContent || "").toLowerCase();
        return text.includes('disability') || text.includes('country') || text.includes('relocate') || 
               text.includes('remote work') || text.includes('work preference');
      });
      console.log(`📊 Found ${relevantLabels.length} labels/headers related to target fields:`);
      relevantLabels.slice(0, 10).forEach((l, i) => {
        console.log(`  ${i + 1}. ${l.tagName} - text: "${l.textContent?.trim().substring(0, 60)}"`);
      });
    }

    async function fillStep() {
      let filledCount = 0;
      console.log("🔍 Scanning for form fields...");
      
      // Run diagnostics
      diagnoseDropdowns();
      
      // Log all available inputs for debugging
      const allInputs = document.querySelectorAll("input, select, textarea");
      console.log(`📋 Found ${allInputs.length} form elements on page`);
      if (allInputs.length > 0) {
        console.log("Available fields:", Array.from(allInputs).slice(0, 10).map(el => ({
          tag: el.tagName,
          type: el.type,
          name: el.name,
          id: el.id,
          placeholder: el.placeholder
        })));
      }
      
      // Helper function to try multiple methods for a field
      function tryFillField(fieldName, value, selectors, labelTexts = [], placeholderTexts = []) {
        if (!value && value !== 0 && value !== false) return false;
        
        console.log(`📝 Attempting to fill: ${fieldName} = "${value}"`);
        
        // Try selectors first
        for (const selector of selectors) {
          if (fillInput(selector, value)) {
            console.log(`✅ ${fieldName} filled via selector: ${selector}`);
            return true;
          }
        }
        
        // Try placeholders
        for (const placeholder of placeholderTexts) {
          if (fillInputByPlaceholder(placeholder, value)) {
            console.log(`✅ ${fieldName} filled via placeholder: ${placeholder}`);
            return true;
          }
        }
        
        // Try labels
        for (const label of labelTexts) {
          if (fillInputByLabel(label, value)) {
            console.log(`✅ ${fieldName} filled via label: ${label}`);
            return true;
          }
        }
        
        console.log(`⚠️ ${fieldName} could not be filled`);
        return false;
      }
      
      // ============================================
      // STEP 1: Resume (File Upload)
      // ============================================
      // Note: File uploads cannot be automated due to browser security restrictions
      // User must manually upload resume file
      console.log("⏭️ Step 1: Resume upload (manual - browser security restriction)");
      
      // ============================================
      // STEP 2: Contact Information
      // ============================================
      console.log("\n📋 Step 2: Contact Information");
      
      // First Name
      if (tryFillField("First Name", data.firstName, 
        ['input[name*="first" i]', 'input[id*="first" i]', 'input[placeholder*="first" i]'],
        ["first name", "firstname", "first"],
        ["first", "First"]
      )) filledCount++;
      
      // Last Name
      if (tryFillField("Last Name", data.lastName,
        ['input[name*="last" i]', 'input[id*="last" i]', 'input[placeholder*="last" i]'],
        ["last name", "lastname", "last"],
        ["last", "Last"]
      )) filledCount++;
      
      // Email Address
      if (tryFillField("Email Address", data.email,
        ['input[type="email"]', 'input[name*="email" i]', 'input[id*="email" i]'],
        ["email", "e-mail"],
        ["email", "Email", "e-mail"]
      )) filledCount++;
      
      // Phone Country Code (dropdown/select - must come first)
      if (data.currentAddress && data.currentAddress.country) {
        console.log(`📝 Attempting to fill: Phone Country Code = "${data.currentAddress.country}"`);
        let phoneCountryFilled = false;
        
        // Try by label first (most reliable)
        if (selectByLabel("phone country", data.currentAddress.country) || 
            selectByLabel("country code", data.currentAddress.country) ||
            selectByLabel("phone code", data.currentAddress.country)) {
          filledCount++;
          phoneCountryFilled = true;
          console.log(`✅ Phone Country Code filled via label`);
        }
        
        // Try by various selectors
        if (!phoneCountryFilled) {
          const selectors = [
            'select[name*="phone" i][name*="country" i]',
            'select[id*="phone" i][id*="country" i]',
            'select[name*="phone" i][name*="code" i]',
            'select[id*="phone" i][id*="code" i]',
            'select[name*="countrycode" i]',
            'select[id*="countrycode" i]',
            'select[name*="phone" i]',
            'select[id*="phone" i]'
          ];
          
          for (const selector of selectors) {
            if (selectOption(selector, data.currentAddress.country)) {
              filledCount++;
              phoneCountryFilled = true;
              console.log(`✅ Phone Country Code filled via selector: ${selector}`);
              break;
            }
          }
        }
        
        if (!phoneCountryFilled) {
          console.log(`⚠️ Phone Country Code could not be filled - continuing with other fields`);
        }
      }
      
      // Phone Type (dropdown/select - must come before phone number)
      if (data.phoneType) {
        console.log(`📝 Attempting to fill: Phone Type = "${data.phoneType}"`);
        let phoneTypeFilled = false;
        
        // Try select dropdowns specifically for phone type (not phone number)
        if (selectOption('select[name*="phone" i][name*="type" i], select[id*="phone" i][id*="type" i], select[name*="phonetype" i], select[id*="phonetype" i]', data.phoneType)) {
          filledCount++;
          phoneTypeFilled = true;
          console.log(`✅ Phone Type filled via select (type-specific)`);
        }
        
        // Try all selects and check if they're phone type related
        if (!phoneTypeFilled) {
          const allSelects = document.querySelectorAll('select[name*="phone" i], select[id*="phone" i]');
          for (const sel of allSelects) {
            // Check if this is a phone type select (not phone number or country code)
            const name = (sel.name || '').toLowerCase();
            const id = (sel.id || '').toLowerCase();
            const isPhoneType = (name.includes('type') && !name.includes('country') && !name.includes('code')) || 
                               (id.includes('type') && !id.includes('country') && !id.includes('code')) ||
                               name.includes('phonetype') ||
                               id.includes('phonetype') ||
                               Array.from(sel.options).some(opt => 
                                 opt.text.toLowerCase().includes('mobile') || 
                                 opt.text.toLowerCase().includes('home') ||
                                 opt.text.toLowerCase().includes('work')
                               );
            
            if (isPhoneType && selectOption(null, data.phoneType, sel)) {
              filledCount++;
              phoneTypeFilled = true;
              console.log(`✅ Phone Type filled via select (detected as type)`);
              break;
            }
          }
        }
        
        // Try by label
        if (!phoneTypeFilled && selectByLabel("phone type", data.phoneType)) {
          filledCount++;
          phoneTypeFilled = true;
          console.log(`✅ Phone Type filled via label`);
        }
        
        // Try custom dropdown
        if (!phoneTypeFilled && await fillCustomDropdown("phone type", data.phoneType)) {
          filledCount++;
          phoneTypeFilled = true;
        }
        
        // Fallback to text click
        if (!phoneTypeFilled) {
          if (clickByText(data.phoneType)) {
            console.log(`✅ Phone Type clicked: ${data.phoneType}`);
          }
          // Try variations
          clickByText("Mobile");
          clickByText("mobile");
        }
      }
      
      // Phone Number (input field - must exclude phone type and country code fields)
      if (data.phoneNumber) {
        console.log(`📝 Attempting to fill: Phone Number = "${data.phoneNumber}"`);
        
        // More specific selectors that exclude "type" and "country"/"code" fields
        const phoneNumberSelectors = [
          'input[type="tel"]',
          'input[name*="phone" i]:not([name*="type" i]):not([name*="country" i]):not([name*="code" i])',
          'input[id*="phone" i]:not([id*="type" i]):not([id*="country" i]):not([id*="code" i])',
          'input[name*="phonenumber" i]',
          'input[id*="phonenumber" i]',
          'input[name*="phoneNumber" i]',
          'input[id*="phoneNumber" i]'
        ];
        
        let phoneNumberFilled = false;
        for (const selector of phoneNumberSelectors) {
          const input = document.querySelector(selector);
          if (input && input.tagName === 'INPUT' && input.type !== 'hidden') {
            // Double check it's not a phone type or country code field
            const name = (input.name || '').toLowerCase();
            const id = (input.id || '').toLowerCase();
            if (!name.includes('type') && !id.includes('type') && 
                !name.includes('phonetype') && !id.includes('phonetype') &&
                !name.includes('country') && !id.includes('country') &&
                !name.includes('code') && !id.includes('code') &&
                !name.includes('countrycode') && !id.includes('countrycode')) {
              if (fillInput(selector, data.phoneNumber)) {
                filledCount++;
                phoneNumberFilled = true;
                console.log(`✅ Phone Number filled via selector: ${selector}`);
                break;
              }
            }
          }
        }
        
        // Try by placeholder (exclude "type", "country", "code")
        if (!phoneNumberFilled) {
          const inputs = Array.from(document.querySelectorAll("input[type='tel'], input"));
          const phoneInput = inputs.find(inp => {
            const placeholder = (inp.placeholder || "").toLowerCase();
            const name = (inp.name || "").toLowerCase();
            const id = (inp.id || "").toLowerCase();
            return (placeholder.includes("phone") || placeholder.includes("number") || 
                   name.includes("phone") || id.includes("phone")) &&
                   !placeholder.includes("type") && !name.includes("type") && !id.includes("type") &&
                   !placeholder.includes("country") && !name.includes("country") && !id.includes("country") &&
                   !placeholder.includes("code") && !name.includes("code") && !id.includes("code") &&
                   inp.type !== 'hidden';
          });
          
          if (phoneInput) {
            try {
              phoneInput.focus();
              phoneInput.value = data.phoneNumber;
              phoneInput.dispatchEvent(new Event("input", { bubbles: true }));
              phoneInput.dispatchEvent(new Event("change", { bubbles: true }));
              filledCount++;
              phoneNumberFilled = true;
              console.log(`✅ Phone Number filled via placeholder/name detection`);
            } catch (error) {
              console.error(`Error filling phone number:`, error);
            }
          }
        }
        
        // Try by label (exclude "type", "country", "code")
        if (!phoneNumberFilled) {
          const labels = Array.from(document.querySelectorAll("label"));
          const phoneLabel = labels.find(l => {
            const text = (l.textContent || "").toLowerCase();
            return (text.includes("phone") || text.includes("number") || text.includes("telephone")) &&
                   !text.includes("type") && !text.includes("phone type") &&
                   !text.includes("country") && !text.includes("code") &&
                   !text.includes("country code") && !text.includes("phone country");
          });
          
          if (phoneLabel) {
            const input = phoneLabel.querySelector("input") || 
                         document.querySelector(`#${phoneLabel.getAttribute("for")}`) ||
                         phoneLabel.nextElementSibling?.querySelector("input");
            
            if (input && input.tagName === 'INPUT' && input.type !== 'hidden') {
              try {
                input.focus();
                input.value = data.phoneNumber;
                input.dispatchEvent(new Event("input", { bubbles: true }));
                input.dispatchEvent(new Event("change", { bubbles: true }));
                filledCount++;
                phoneNumberFilled = true;
                console.log(`✅ Phone Number filled via label`);
              } catch (error) {
                console.error(`Error filling phone number by label:`, error);
              }
            }
          }
        }
        
        if (!phoneNumberFilled) {
          console.log(`⚠️ Phone Number could not be filled`);
        }
      }
      
      // ============================================
      // STEP 3: Source
      // ============================================
      console.log("\n📋 Step 3: Source");
      
      // How did you hear about this position?
      if (data.commonQuestions?.howDidYouHear) {
        console.log(`📝 Attempting to click: How did you hear = "${data.commonQuestions.howDidYouHear}"`);
        let howDidYouHearFilled = false;
        if (clickByText(data.commonQuestions.howDidYouHear)) {
          filledCount++;
          howDidYouHearFilled = true;
          console.log(`✅ How did you hear clicked: ${data.commonQuestions.howDidYouHear}`);
        }
        // Try variations
        if (!howDidYouHearFilled && clickByText("LinkedIn")) {
          filledCount++;
          howDidYouHearFilled = true;
        }
        if (!howDidYouHearFilled && clickByText("linkedin")) {
          filledCount++;
          howDidYouHearFilled = true;
        }
      }
      
      // ============================================
      // STEP 4: Voluntary Self-Identification of Disability
      // ============================================
      console.log("\n📋 Step 4: Voluntary Self-Identification of Disability");
      
      // Full Name
      if (data.fullName) {
        if (tryFillField("Full Name", data.fullName,
          ['input[name*="full" i]', 'input[id*="full" i]'],
          ["full name", "fullname"],
          []
        )) filledCount++;
      }
      
      // Date
      if (data.lastUpdated) {
        if (tryFillField("Date", data.lastUpdated,
          ['input[type="date"]', 'input[name*="date" i]', 'input[id*="date" i]'],
          ["date", "last updated"],
          ["date", "Date"]
        )) filledCount++;
      }
      
      // Disability Status
      if (data.disabilityStatus) {
        console.log(`📝 Attempting to fill: Disability Status = "${data.disabilityStatus}"`);
        let disabilityFilled = false;
        
        // Try ALL selects on the page
        const allSelects = document.querySelectorAll("select");
        for (const sel of allSelects) {
          const hasDisabilityOptions = Array.from(sel.options).some(opt => {
            const text = (opt.text || "").toLowerCase();
            return text.includes('disability') || text === 'no' || text === 'yes';
          });
          
          const label = Array.from(document.querySelectorAll("label")).find(l => 
            l.getAttribute('for') === sel.id || l.textContent?.toLowerCase().includes('disability')
          );
          
          if (hasDisabilityOptions || sel.name?.toLowerCase().includes('disability') || 
              sel.id?.toLowerCase().includes('disability') || label) {
            if (selectOption(null, data.disabilityStatus, sel)) {
              filledCount++;
              disabilityFilled = true;
              console.log(`✅ Disability Status filled via select`);
              break;
            }
          }
        }
        
        if (!disabilityFilled && selectByLabel("disability status", data.disabilityStatus)) {
          filledCount++;
          disabilityFilled = true;
        }
        if (!disabilityFilled && selectOption('select[name*="disability" i], select[id*="disability" i]', data.disabilityStatus)) {
          filledCount++;
          disabilityFilled = true;
        }
        if (!disabilityFilled && await fillCustomDropdown("disability status", data.disabilityStatus)) {
          filledCount++;
          disabilityFilled = true;
        }
        if (!disabilityFilled && clickByText(data.disabilityStatus)) {
          console.log(`✅ Disability Status clicked: ${data.disabilityStatus}`);
        }
      }
      
      // ============================================
      // STEP 5: Veteran's Self-Identification
      // ============================================
      console.log("\n📋 Step 5: Veteran's Self-Identification");
      
      // Veteran Status
      if (data.veteranStatus) {
        console.log(`📝 Attempting to fill: Veteran Status = "${data.veteranStatus}"`);
        let veteranFilled = false;
        
        if (selectByLabel("veteran status", data.veteranStatus) || selectByLabel("veteran", data.veteranStatus)) {
          filledCount++;
          veteranFilled = true;
          console.log(`✅ Veteran Status filled via select dropdown`);
        }
        if (!veteranFilled && selectOption('select[name*="veteran" i], select[id*="veteran" i]', data.veteranStatus)) {
          filledCount++;
          veteranFilled = true;
        }
        if (!veteranFilled && await fillCustomDropdown("veteran status", data.veteranStatus)) {
          filledCount++;
          veteranFilled = true;
        }
        if (!veteranFilled && clickByText(data.veteranStatus)) {
          console.log(`✅ Veteran Status clicked: ${data.veteranStatus}`);
        }
      }
      
      // ============================================
      // STEP 6: Relocation
      // ============================================
      console.log("\n📋 Step 6: Relocation");
      
      // Willing to Relocate
      if (data.willingToRelocate !== undefined) {
        const relocateText = data.willingToRelocate ? "Yes" : "No";
        console.log(`📝 Attempting to click: Willing to Relocate = "${relocateText}"`);
        let relocateFilled = false;
        if (clickByText(relocateText)) {
          filledCount++;
          relocateFilled = true;
          console.log(`✅ Willing to Relocate clicked: ${relocateText}`);
        }
        // Try variations
        if (!relocateFilled && clickByText(data.willingToRelocate ? "yes" : "no")) {
          filledCount++;
          relocateFilled = true;
        }
        if (!relocateFilled && clickByText("Willing to relocate")) {
          filledCount++;
          relocateFilled = true;
        }
      }
      
      // ============================================
      // STEP 7: Cover Letter (File Upload)
      // ============================================
      // Note: File uploads cannot be automated due to browser security restrictions
      // User must manually upload cover letter file
      console.log("\n⏭️ Step 7: Cover letter upload (manual - browser security restriction)");
      
      // ============================================
      // STEP 8: Address
      // ============================================
      console.log("\n📋 Step 8: Address");
      
      // Street Address
      if (data.currentAddress && data.currentAddress.street) {
        if (tryFillField("Street Address", data.currentAddress.street,
          ['input[name*="street" i]', 'input[name*="address" i]', 'input[name*="address1" i]', 'input[id*="street" i]', 'input[id*="address" i]'],
          ["street", "street address", "address", "address line 1", "address line1"],
          ["Street", "Address", "Address Line 1"]
        )) filledCount++;
      }
      
      // City
      if (data.currentAddress && data.currentAddress.city) {
        if (tryFillField("City", data.currentAddress.city,
          ['input[name*="city" i]', 'input[id*="city" i]'],
          ["city"],
          ["City"]
        )) filledCount++;
      }
      
      // State (could be input or select)
      if (data.currentAddress && data.currentAddress.state) {
        console.log(`📝 Attempting to fill: State = "${data.currentAddress.state}"`);
        let stateFilled = false;
        if (fillInput('input[placeholder*="State" i], input[name*="state" i]', data.currentAddress.state)) {
          filledCount++;
          stateFilled = true;
          console.log(`✅ State filled via input`);
        }
        if (!stateFilled && selectOption('select[name*="state" i], select[id*="state" i]', data.currentAddress.state)) {
          filledCount++;
          stateFilled = true;
          console.log(`✅ State filled via select`);
        }
        if (!stateFilled && selectByLabel("state", data.currentAddress.state)) {
          filledCount++;
          stateFilled = true;
          console.log(`✅ State filled via label select`);
        }
        if (!stateFilled && fillInputByLabel("state", data.currentAddress.state)) {
          filledCount++;
          console.log(`✅ State filled via label input`);
        }
      }
      
      // Postal Code
      if (data.currentAddress && data.currentAddress.zipCode) {
        if (tryFillField("Postal Code", data.currentAddress.zipCode,
          ['input[placeholder*="Zip" i]', 'input[placeholder*="Postal" i]', 'input[name*="zip" i]', 'input[name*="postal" i]', 'input[name*="postalCode" i]'],
          ["zip", "postal", "zip code", "postal code", "postalcode"],
          ["Zip", "Postal", "ZIP", "Postal Code"]
        )) filledCount++;
      }
      
      // 9. Country Name - AGGRESSIVE SEARCH (data.json: "United States")
      if (data.currentAddress && data.currentAddress.country) {
        console.log(`📝 Attempting to fill: Country = "${data.currentAddress.country}"`);
        let countryFilled = false;
        
        // Try ALL selects on the page - country dropdowns are common
        const allSelects = document.querySelectorAll("select");
        console.log(`🔍 Trying ${allSelects.length} select elements for country "${data.currentAddress.country}"...`);
        for (const sel of allSelects) {
          // Check if this select has country-like options
          const hasCountryOptions = Array.from(sel.options).some(opt => {
            const text = (opt.text || "").toLowerCase();
            return text.includes('united states') || text.includes('usa') || text.includes('canada') || 
                   text.includes('mexico') || text.includes('country') || sel.name?.toLowerCase().includes('country') ||
                   sel.id?.toLowerCase().includes('country');
          });
          
          if (hasCountryOptions || sel.name?.toLowerCase().includes('country') || 
              sel.id?.toLowerCase().includes('country') || sel.placeholder?.toLowerCase().includes('country')) {
            console.log(`  Trying select: name="${sel.name}", id="${sel.id}", placeholder="${sel.placeholder}"`);
            if (selectOption(null, data.currentAddress.country, sel)) {
              filledCount++;
              countryFilled = true;
              console.log(`✅ Country filled via select (name: ${sel.name}, id: ${sel.id})`);
              break;
            }
          }
        }
        
        // Try standard select dropdown by selector
        if (!countryFilled && selectOption('select[name*="country" i], select[id*="country" i]', data.currentAddress.country)) {
          filledCount++;
          countryFilled = true;
          console.log(`✅ Country filled via select selector`);
        }
        if (!countryFilled && selectByLabel("country", data.currentAddress.country)) {
          filledCount++;
          countryFilled = true;
          console.log(`✅ Country filled via label select`);
        }
        // Try custom dropdown (div-based, React Select, etc.)
        if (!countryFilled && await fillCustomDropdown("country", data.currentAddress.country)) {
          filledCount++;
          countryFilled = true;
        }
        // Try input field
        if (!countryFilled && fillInput('input[placeholder*="Country" i], input[name*="country" i]', data.currentAddress.country)) {
          filledCount++;
          countryFilled = true;
          console.log(`✅ Country filled via input`);
        }
        if (!countryFilled && fillInputByLabel("country", data.currentAddress.country)) {
          filledCount++;
          countryFilled = true;
          console.log(`✅ Country filled via label input`);
        }
        
        if (!countryFilled) {
          console.log(`❌ Country NOT filled - tried all methods. Value from data.json: "${data.currentAddress.country}"`);
        }
      }
      
      // Country
      if (data.currentAddress && data.currentAddress.country) {
        console.log(`📝 Attempting to fill: Country = "${data.currentAddress.country}"`);
        let countryFilled = false;
        
        // Try ALL selects on the page - country dropdowns are common
        const allSelects = document.querySelectorAll("select");
        for (const sel of allSelects) {
          const hasCountryOptions = Array.from(sel.options).some(opt => {
            const text = (opt.text || "").toLowerCase();
            return text.includes('united states') || text.includes('usa') || text.includes('canada') || 
                   text.includes('mexico') || text.includes('country') || sel.name?.toLowerCase().includes('country') ||
                   sel.id?.toLowerCase().includes('country');
          });
          
          if (hasCountryOptions || sel.name?.toLowerCase().includes('country') || 
              sel.id?.toLowerCase().includes('country') || sel.placeholder?.toLowerCase().includes('country')) {
            if (selectOption(null, data.currentAddress.country, sel)) {
              filledCount++;
              countryFilled = true;
              console.log(`✅ Country filled via select`);
              break;
            }
          }
        }
        
        if (!countryFilled && selectOption('select[name*="country" i], select[id*="country" i]', data.currentAddress.country)) {
          filledCount++;
          countryFilled = true;
        }
        if (!countryFilled && selectByLabel("country", data.currentAddress.country)) {
          filledCount++;
          countryFilled = true;
        }
        if (!countryFilled && await fillCustomDropdown("country", data.currentAddress.country)) {
          filledCount++;
          countryFilled = true;
        }
        if (!countryFilled && fillInput('input[placeholder*="Country" i], input[name*="country" i]', data.currentAddress.country)) {
          filledCount++;
          countryFilled = true;
        }
        if (!countryFilled && fillInputByLabel("country", data.currentAddress.country)) {
          filledCount++;
        }
      }
      
      // ============================================
      // STEP 9: Application Questions
      // ============================================
      console.log("\n📋 Step 9: Application Questions");
      
      // Salary Expectations
      if (data.desiredSalary) {
        if (tryFillField("Salary Expectations", data.desiredSalary,
          ['input[name*="salary" i]', 'input[id*="salary" i]', 'input[name*="annual" i]', 'input[type="number"]'],
          ["salary", "annual salary", "desired salary", "expected salary", "salary expectations"],
          ["salary", "Salary", "Annual Salary"]
        )) filledCount++;
      }
      
      // Remote Work Preference
      if (data.remoteWorkPreference) {
        console.log(`📝 Attempting to click: Remote Work Preference = "${data.remoteWorkPreference}"`);
        let remoteFilled = false;
        if (clickByText(data.remoteWorkPreference)) {
          filledCount++;
          remoteFilled = true;
          console.log(`✅ Remote Work Preference clicked: ${data.remoteWorkPreference}`);
        }
        // Try variations
        if (!remoteFilled && clickByText("Hybrid")) {
          filledCount++;
          remoteFilled = true;
        }
        if (!remoteFilled && clickByText("hybrid")) {
          filledCount++;
          remoteFilled = true;
        }
        if (!remoteFilled && clickByText("Remote")) {
          filledCount++;
          remoteFilled = true;
        }
        if (!remoteFilled && clickByText("remote")) {
          filledCount++;
          remoteFilled = true;
        }
      }
      
      // ============================================
      // STEP 10: Position-Specific Questions
      // ============================================
      console.log("\n📋 Step 10: Position-Specific Questions");
      
      // Legal Permit to Work (Authorized to Work)
      if (data.authorizedToWork !== undefined) {
        const workText = data.authorizedToWork ? "Yes" : "No";
        console.log(`📝 Attempting to click: Legal Permit to Work = "${workText}"`);
        let authorizedFilled = false;
        if (clickByText(workText)) {
          filledCount++;
          authorizedFilled = true;
          console.log(`✅ Legal Permit to Work clicked: ${workText}`);
        }
        // Try variations
        if (!authorizedFilled && clickByText(data.authorizedToWork ? "yes" : "no")) {
          filledCount++;
          authorizedFilled = true;
        }
        if (!authorizedFilled && clickByText("Authorized to work")) {
          filledCount++;
          authorizedFilled = true;
        }
        if (!authorizedFilled && clickByText("authorized to work")) {
          filledCount++;
          authorizedFilled = true;
        }
        if (!authorizedFilled && clickByText("Legal permit to work")) {
          filledCount++;
          authorizedFilled = true;
        }
      }
      
      // Sponsorship Requirement
      if (data.requireSponsorship !== undefined) {
        const sponsorText = data.requireSponsorship ? "Yes" : "No";
        console.log(`📝 Attempting to click: Sponsorship Requirement = "${sponsorText}"`);
        let sponsorFilled = false;
        if (clickByText(sponsorText)) {
          filledCount++;
          sponsorFilled = true;
          console.log(`✅ Sponsorship Requirement clicked: ${sponsorText}`);
        }
        // Try variations
        if (!sponsorFilled && clickByText(data.requireSponsorship ? "yes" : "no")) {
          filledCount++;
          sponsorFilled = true;
        }
        if (!sponsorFilled && clickByText("Require sponsorship")) {
          filledCount++;
          sponsorFilled = true;
        }
        if (!sponsorFilled && clickByText("require sponsorship")) {
          filledCount++;
          sponsorFilled = true;
        }
        if (!sponsorFilled && clickByText("Sponsorship requirement")) {
          filledCount++;
          sponsorFilled = true;
        }
      }
      if (data.disabilityStatus) {
        console.log(`📝 Attempting to fill: Disability Status = "${data.disabilityStatus}"`);
        let disabilityFilled = false;
        
        // Try ALL selects on the page
        const allSelects = document.querySelectorAll("select");
        console.log(`🔍 Trying ${allSelects.length} select elements for disability status "${data.disabilityStatus}"...`);
        for (const sel of allSelects) {
          // Check if this select might be for disability
          const hasDisabilityOptions = Array.from(sel.options).some(opt => {
            const text = (opt.text || "").toLowerCase();
            return text.includes('disability') || text === 'no' || text === 'yes' || 
                   text.includes('i do not') || text.includes("i don't") || text.includes("have a disability");
          });
          
          // Also check label/context
          const label = Array.from(document.querySelectorAll("label")).find(l => 
            l.getAttribute('for') === sel.id || l.textContent?.toLowerCase().includes('disability')
          );
          
          if (hasDisabilityOptions || sel.name?.toLowerCase().includes('disability') || 
              sel.id?.toLowerCase().includes('disability') || label) {
            console.log(`  Trying select: name="${sel.name}", id="${sel.id}", label="${label?.textContent?.trim()}"`);
            if (selectOption(null, data.disabilityStatus, sel)) {
              filledCount++;
              disabilityFilled = true;
              console.log(`✅ Disability Status filled via select (name: ${sel.name}, id: ${sel.id})`);
              break;
            }
          }
        }
        
        // Try standard select dropdown by label
        if (!disabilityFilled && selectByLabel("disability status", data.disabilityStatus)) {
          filledCount++;
          disabilityFilled = true;
          console.log(`✅ Disability Status filled via select dropdown`);
        }
        // Try select by various selectors
        if (!disabilityFilled) {
          const disabilitySelects = document.querySelectorAll('select[name*="disability" i], select[id*="disability" i], select[class*="disability" i]');
          console.log(`  Found ${disabilitySelects.length} disability-specific selects`);
          for (const sel of disabilitySelects) {
            if (selectOption(null, data.disabilityStatus, sel)) {
              filledCount++;
              disabilityFilled = true;
              console.log(`✅ Disability Status filled via select selector`);
              break;
            }
          }
        }
        // Try custom dropdown (div-based, React Select, etc.)
        if (!disabilityFilled && await fillCustomDropdown("disability status", data.disabilityStatus)) {
          filledCount++;
          disabilityFilled = true;
        }
        // Try custom dropdown with just "disability"
        if (!disabilityFilled && await fillCustomDropdown("disability", data.disabilityStatus)) {
          filledCount++;
          disabilityFilled = true;
        }
        // Fallback to text click (for radio buttons)
        if (!disabilityFilled && clickByText(data.disabilityStatus)) {
          filledCount++;
          disabilityFilled = true;
          console.log(`✅ Disability Status clicked: ${data.disabilityStatus}`);
        }
        // Try variations as fallback
        if (!disabilityFilled) {
          clickByText("No");
          clickByText("no");
          clickByText("I do not have a disability");
        }
        
        if (!disabilityFilled) {
          console.log(`❌ Disability Status NOT filled - tried all methods. Value from data.json: "${data.disabilityStatus}"`);
        }
      }
      
      // 16. Veteran Status
      if (data.veteranStatus) {
        console.log(`📝 Attempting to fill: Veteran Status = "${data.veteranStatus}"`);
        let veteranFilled = false;
        
        // Try standard select dropdown first
        if (selectByLabel("veteran status", data.veteranStatus) || selectByLabel("veteran", data.veteranStatus)) {
          filledCount++;
          veteranFilled = true;
          console.log(`✅ Veteran Status filled via select dropdown`);
        }
        // Try select by various selectors
        if (!veteranFilled && selectOption('select[name*="veteran" i], select[id*="veteran" i]', data.veteranStatus)) {
          filledCount++;
          veteranFilled = true;
          console.log(`✅ Veteran Status filled via select selector`);
        }
        // Try custom dropdown (div-based, React Select, etc.)
        if (!veteranFilled && (await fillCustomDropdown("veteran status", data.veteranStatus) || await fillCustomDropdown("veteran", data.veteranStatus))) {
          filledCount++;
          veteranFilled = true;
        }
        // Fallback to text click
        if (!veteranFilled && clickByText(data.veteranStatus)) {
          filledCount++;
          veteranFilled = true;
          console.log(`✅ Veteran Status clicked: ${data.veteranStatus}`);
        }
        // Try variations as fallback
        if (!veteranFilled) {
          clickByText("Not a Veteran");
          clickByText("not a veteran");
          clickByText("No");
        }
      }
      
      // 16.5. Role Status (if exists)
      if (data.roleStatus) {
        console.log(`📝 Attempting to fill: Role Status = "${data.roleStatus}"`);
        let roleFilled = false;
        
        // Try standard select dropdown first
        if (selectByLabel("role status", data.roleStatus) || selectByLabel("role", data.roleStatus)) {
          filledCount++;
          roleFilled = true;
          console.log(`✅ Role Status filled via select dropdown`);
        }
        // Try select by various selectors
        if (!roleFilled && selectOption('select[name*="role" i], select[id*="role" i]', data.roleStatus)) {
          filledCount++;
          roleFilled = true;
          console.log(`✅ Role Status filled via select selector`);
        }
        // Try custom dropdown (div-based, React Select, etc.)
        if (!roleFilled && (await fillCustomDropdown("role status", data.roleStatus) || await fillCustomDropdown("role", data.roleStatus))) {
          filledCount++;
          roleFilled = true;
        }
        // Fallback to text click
        if (!roleFilled && clickByText(data.roleStatus)) {
          filledCount++;
          roleFilled = true;
          console.log(`✅ Role Status clicked: ${data.roleStatus}`);
        }
      }
      
      // 17. Willing to Relocate - AGGRESSIVE SEARCH (data.json: true = "Yes")
      if (data.willingToRelocate !== undefined) {
        const relocateText = data.willingToRelocate ? "Yes" : "No";
        console.log(`📝 Attempting to fill: Willing to Relocate = "${relocateText}" (from data.json: ${data.willingToRelocate})`);
        let relocateFilled = false;
        
        // Try ALL selects on the page
        const allSelects = document.querySelectorAll("select");
        console.log(`🔍 Trying ${allSelects.length} select elements for relocate "${relocateText}"...`);
        for (const sel of allSelects) {
          // Check if this select might be for relocation
          const hasRelocateOptions = Array.from(sel.options).some(opt => {
            const text = (opt.text || "").toLowerCase();
            return text === 'yes' || text === 'no' || text.includes('relocate') || 
                   text.includes('open to') || text.includes('willing');
          });
          
          // Also check label/context
          const label = Array.from(document.querySelectorAll("label, span, div, p, h1, h2, h3, h4, h5, h6")).find(l => {
            const text = (l.textContent || "").toLowerCase();
            return (l.getAttribute('for') === sel.id) || 
                   (text.includes('relocate') && l.closest('div, form, section')?.contains(sel));
          });
          
          if (hasRelocateOptions || sel.name?.toLowerCase().includes('relocate') || 
              sel.id?.toLowerCase().includes('relocate') || sel.name?.toLowerCase().includes('willing') || 
              sel.id?.toLowerCase().includes('willing') || label) {
            console.log(`  Trying select: name="${sel.name}", id="${sel.id}", label="${label?.textContent?.trim().substring(0, 50)}"`);
            if (selectOption(null, relocateText, sel)) {
              filledCount++;
              relocateFilled = true;
              console.log(`✅ Willing to Relocate filled via select (name: ${sel.name}, id: ${sel.id})`);
              break;
            }
          }
        }
        
        // Try standard select dropdown first
        if (!relocateFilled && (selectByLabel("willing to relocate", relocateText) || selectByLabel("relocate", relocateText))) {
          filledCount++;
          relocateFilled = true;
          console.log(`✅ Willing to Relocate filled via select dropdown`);
        }
        // Try select by various selectors
        if (!relocateFilled && selectOption('select[name*="relocate" i], select[id*="relocate" i]', relocateText)) {
          filledCount++;
          relocateFilled = true;
          console.log(`✅ Willing to Relocate filled via select selector`);
        }
        // Try custom dropdown (div-based, React Select, etc.)
        if (!relocateFilled && (await fillCustomDropdown("willing to relocate", relocateText) || await fillCustomDropdown("relocate", relocateText))) {
          filledCount++;
          relocateFilled = true;
        }
        // Fallback to text click (for radio buttons)
        if (!relocateFilled && clickByText(relocateText)) {
          filledCount++;
          relocateFilled = true;
          console.log(`✅ Willing to Relocate clicked: ${relocateText}`);
        }
        // Try variations as fallback
        if (!relocateFilled) {
          clickByText(data.willingToRelocate ? "yes" : "no");
          clickByText("Willing to relocate");
          clickByText("willing to relocate");
          clickByText("Open to relocation");
        }
        
        if (!relocateFilled) {
          console.log(`❌ Willing to Relocate NOT filled - tried all methods. Value from data.json: ${data.willingToRelocate} (should be "${relocateText}")`);
        }
      }
      
      // 18. Remote Work Preference - AGGRESSIVE SEARCH (data.json: "hybrid")
      if (data.remoteWorkPreference) {
        console.log(`📝 Attempting to fill: Remote Work Preference = "${data.remoteWorkPreference}"`);
        let remoteFilled = false;
        
        // Try ALL selects on the page
        const allSelects = document.querySelectorAll("select");
        console.log(`🔍 Trying ${allSelects.length} select elements for remote work "${data.remoteWorkPreference}"...`);
        for (const sel of allSelects) {
          // Check if this select might be for work preference
          const hasWorkPreferenceOptions = Array.from(sel.options).some(opt => {
            const text = (opt.text || "").toLowerCase();
            return text.includes('hybrid') || text.includes('remote') || text.includes('onsite') || 
                   text.includes('on-site') || text.includes('work') || text.includes('preference');
          });
          
          // Also check label/context
          const label = Array.from(document.querySelectorAll("label, span, div, p, h1, h2, h3, h4, h5, h6")).find(l => {
            const text = (l.textContent || "").toLowerCase();
            return (l.getAttribute('for') === sel.id) || 
                   ((text.includes('remote') || text.includes('work') || text.includes('preference') || 
                     text.includes('hybrid') || text.includes('onsite')) && 
                    l.closest('div, form, section')?.contains(sel));
          });
          
          if (hasWorkPreferenceOptions || sel.name?.toLowerCase().includes('remote') || 
              sel.id?.toLowerCase().includes('remote') || sel.name?.toLowerCase().includes('work') || 
              sel.id?.toLowerCase().includes('work') || sel.name?.toLowerCase().includes('preference') || 
              sel.id?.toLowerCase().includes('preference') || label) {
            console.log(`  Trying select: name="${sel.name}", id="${sel.id}", label="${label?.textContent?.trim().substring(0, 50)}"`);
            if (selectOption(null, data.remoteWorkPreference, sel)) {
              filledCount++;
              remoteFilled = true;
              console.log(`✅ Remote Work Preference filled via select (name: ${sel.name}, id: ${sel.id})`);
              break;
            }
          }
        }
        
        // Try standard select dropdown first
        if (!remoteFilled && (selectByLabel("remote work", data.remoteWorkPreference) || 
            selectByLabel("work preference", data.remoteWorkPreference) ||
            selectByLabel("remote", data.remoteWorkPreference))) {
          filledCount++;
          remoteFilled = true;
          console.log(`✅ Remote Work Preference filled via select dropdown`);
        }
        // Try select by various selectors
        if (!remoteFilled && selectOption('select[name*="remote" i], select[id*="remote" i], select[name*="work" i], select[id*="work" i]', data.remoteWorkPreference)) {
          filledCount++;
          remoteFilled = true;
          console.log(`✅ Remote Work Preference filled via select selector`);
        }
        // Try custom dropdown (div-based, React Select, etc.)
        if (!remoteFilled && (await fillCustomDropdown("remote work", data.remoteWorkPreference) || 
                              await fillCustomDropdown("work preference", data.remoteWorkPreference) ||
                              await fillCustomDropdown("remote", data.remoteWorkPreference))) {
          filledCount++;
          remoteFilled = true;
        }
        // Fallback to text click (for radio buttons)
        if (!remoteFilled && clickByText(data.remoteWorkPreference)) {
          filledCount++;
          remoteFilled = true;
          console.log(`✅ Remote Work Preference clicked: ${data.remoteWorkPreference}`);
        }
        // Try variations as fallback
        if (!remoteFilled) {
          clickByText("Hybrid");
          clickByText("hybrid");
          clickByText("Remote");
          clickByText("remote");
          clickByText("Hybrid (2-3 days in office)");
        }
        
        if (!remoteFilled) {
          console.log(`❌ Remote Work Preference NOT filled - tried all methods. Value from data.json: "${data.remoteWorkPreference}"`);
        }
      }
      
      // 19. Authorized to Work
      if (data.authorizedToWork !== undefined) {
        const workText = data.authorizedToWork ? "Yes" : "No";
        console.log(`📝 Attempting to click: Authorized to Work = "${workText}"`);
        let authorizedFilled = false;
        if (clickByText(workText)) {
          filledCount++;
          authorizedFilled = true;
          console.log(`✅ Authorized to Work clicked: ${workText}`);
        }
        // Try variations
        if (!authorizedFilled && clickByText(data.authorizedToWork ? "yes" : "no")) {
          filledCount++;
          authorizedFilled = true;
        }
        if (!authorizedFilled && clickByText("Authorized to work")) {
          filledCount++;
          authorizedFilled = true;
        }
        if (!authorizedFilled && clickByText("authorized to work")) {
          filledCount++;
          authorizedFilled = true;
        }
        if (!authorizedFilled && clickByText("Legal permit to work")) {
          filledCount++;
          authorizedFilled = true;
        }
      }
      
      // 20. Require Sponsorship
      if (data.requireSponsorship !== undefined) {
        const sponsorText = data.requireSponsorship ? "Yes" : "No";
        console.log(`📝 Attempting to click: Require Sponsorship = "${sponsorText}"`);
        let sponsorFilled = false;
        if (clickByText(sponsorText)) {
          filledCount++;
          sponsorFilled = true;
          console.log(`✅ Require Sponsorship clicked: ${sponsorText}`);
        }
        // Try variations
        if (!sponsorFilled && clickByText(data.requireSponsorship ? "yes" : "no")) {
          filledCount++;
          sponsorFilled = true;
        }
        if (!sponsorFilled && clickByText("Require sponsorship")) {
          filledCount++;
          sponsorFilled = true;
        }
        if (!sponsorFilled && clickByText("require sponsorship")) {
          filledCount++;
          sponsorFilled = true;
        }
        if (!sponsorFilled && clickByText("Sponsorship requirement")) {
          filledCount++;
          sponsorFilled = true;
        }
      }
      
      console.log(`📊 Filled ${filledCount} fields in this step`);
      return filledCount;
    }

    // Run through multiple steps with better detection
    console.log("🔄 Starting multi-step autofill...");
    let totalFilled = 0;
    let stepsCompleted = 0;
    
  for (let i = 0; i < 10; i++) {
      console.log(`\n--- Step ${i + 1} ---`);
      await wait(500); // Wait a bit before each step
      
      const filled = await fillStep();
      totalFilled += filled;
      stepsCompleted = i + 1;
      
      console.log(`Step ${i + 1}: Filled ${filled} fields`);
      
      if (filled === 0 && i > 2) {
        console.log("⚠️ No fields found for 3+ steps, may have reached the end");
        // Try one more time with longer wait
        await wait(2000);
        const retryFilled = await fillStep();
        if (retryFilled === 0) {
          break;
        }
        totalFilled += retryFilled;
      }
      
    await wait(1500);
      
      if (i < 9) { // Don't click next on last iteration
        const nextClicked = clickNext();
        if (nextClicked) {
          await wait(2000); // Wait for next page to load
        } else {
          console.log("⚠️ Could not find Next button, waiting longer...");
          await wait(3000);
        }
      }
    }
    
    console.log(`\n📊 Total fields filled: ${totalFilled}`);

    // Final summary
    const finalInputs = document.querySelectorAll("input[value]:not([value='']), textarea[value]:not([value='']), select[value]:not([value=''])");
    console.log(`📝 Total filled inputs on page: ${finalInputs.length}`);
    
    console.log("✅ Autofill completed successfully!");
    
    // Always show completion message
    if (totalFilled > 0) {
      alert(`✅ Autofill completed! Filled ${totalFilled} fields across ${stepsCompleted} steps. Please review the form before submitting.`);
    } else {
      alert("⚠️ Autofill completed but no fields were filled. Please check the browser console (F12) for details. The form might use different field names.");
    }
  } catch (error) {
    console.error("❌ Autofill error:", error);
    console.error("Error stack:", error.stack);
    alert("Error during autofill: " + error.message + "\n\nCheck browser console (F12) for details.");
  }
})();
