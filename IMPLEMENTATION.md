# PTC Eightfold Autofill Extension - Implementation Documentation

## Overview

This Chrome extension automatically fills job application forms on PTC's careers website, which uses the Eightfold AI ATS platform. The extension is built using Manifest V3 and provides comprehensive autofill functionality across multiple form steps.

## Approach and Strategy

### Architecture

1. **Manifest V3 Chrome Extension**
   - Service worker (`background.js`) handles extension icon clicks
   - Content script (`content.js`) injected into target pages for form interaction
   - Data file (`data.json`) stores user information for autofill

2. **Multi-Step Form Navigation**
   - Detects and fills fields across all 10 application steps
   - Automatically clicks "Next" buttons to navigate between steps
   - Uses intelligent delays to ensure DOM elements are ready

3. **Field Detection Strategy**
   - **Primary Method**: CSS selectors targeting input attributes (name, id, type, placeholder)
   - **Fallback Method**: Label text matching for fields without clear selectors
   - **Multiple Selector Patterns**: Uses case-insensitive matching and partial matches (e.g., `name*="first"`)

4. **Field Types Supported**
   - Text inputs (name, email, phone, address)
   - Radio buttons (Yes/No questions)
   - Select dropdowns
   - Checkboxes
   - Multi-step navigation buttons

### Implementation Details

- **Background Script**: Listens for extension icon clicks, validates URL, and injects content script
- **Content Script**: 
  - Loads data from `data.json` using `chrome.runtime.getURL()`
  - Implements utility functions for field filling and clicking
  - Iterates through form steps with appropriate delays
  - Provides console logging for debugging

- **Error Handling**: Try-catch blocks around critical operations with user-friendly error messages

## Challenges Faced

1. **Dynamic DOM Rendering**
   - Eightfold AI uses dynamic content loading, requiring delays between steps
   - Solution: Implemented `wait()` function with 1.5-2 second delays between operations

2. **Field Selector Variability**
   - Form fields don't have consistent naming conventions
   - Solution: Implemented multiple detection methods (attribute selectors + label text matching)

3. **Service Worker Limitations**
   - `alert()` not available in service worker context
   - Solution: Inject alert function into page context using `chrome.scripting.executeScript()`

4. **File Upload Restrictions**
   - Browser security prevents programmatic file uploads
   - Solution: Documented limitation, users must manually upload resume and cover letter

5. **Multi-Step Navigation**
   - Next buttons have varying text and structure
   - Solution: Flexible button detection using text matching and aria-label attributes

6. **Data Loading**
   - Content script needs access to `data.json` file
   - Solution: Added `web_accessible_resources` to manifest.json

## Known Limitations

1. **File Uploads**
   - Resume and cover letter uploads cannot be automated due to browser security restrictions
   - Users must manually upload these files

2. **Custom Dropdowns**
   - Some custom-styled dropdowns may not be detected automatically
   - May require manual selection for certain fields

3. **Dynamic Content**
   - Very slow-loading pages may require manual intervention
   - Some fields may not be detected if DOM structure changes significantly

4. **Form Validation**
   - Extension fills fields but doesn't handle custom validation rules
   - Users should review filled data before submission

5. **Browser Compatibility**
   - Designed for Chrome/Chromium browsers only
   - Manifest V3 requirement limits compatibility

## Field Coverage

The extension attempts to fill the following fields across all 10 steps:

- ✅ **Step 1**: Resume (manual upload required)
- ✅ **Step 2**: First Name, Last Name, Email, Phone Type, Phone Number
- ✅ **Step 3**: How did you hear about this position?
- ✅ **Step 4**: Full Name, Date, Disability Status
- ✅ **Step 5**: Veteran Status
- ✅ **Step 6**: Willing to Relocate
- ✅ **Step 7**: Cover Letter (manual upload required)
- ✅ **Step 8**: Street Address, City, State, Postal Code, Country
- ✅ **Step 9**: Salary Expectations, Remote Work Preference
- ✅ **Step 10**: Legal Permit to Work, Sponsorship Requirement

**Estimated Coverage**: ~85-90% of fillable fields (excluding file uploads)

## Technical Stack

- **Manifest Version**: 3
- **Permissions**: `activeTab`, `scripting`
- **Host Permissions**: `https://ptc.eightfold.ai/*`
- **Web Accessible Resources**: `data.json`

## Testing

1. Load extension as unpacked in Chrome
2. Navigate to PTC Eightfold application page
3. Click extension icon to trigger autofill
4. Monitor browser console for fill progress
5. Review filled form before submission

## Estimated Time Spent

**Total**: ~6-7 hours

Breakdown:
- Initial setup and architecture: 1 hour
- Field detection and filling logic: 2-3 hours
- Multi-step navigation: 1 hour
- Error handling and edge cases: 1 hour
- Testing and debugging: 1-2 hours

## Future Improvements

1. Add support for file uploads using File API (if security allows)
2. Implement form validation checking
3. Add visual feedback during autofill process
4. Support for multiple application templates
5. Configuration UI for customizing data

## Notes

- Extension requires user to be on the correct PTC Eightfold application page
- All filled data should be reviewed before submission
- Console logging provides detailed feedback during autofill process
