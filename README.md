# PTC Eightfold Autofill Chrome Extension
link to the video
https://www.loom.com/share/b3e85bfbb2c34e05bb348de967cf3859

## Folder Structure

```
Burhan_PTC_Eightfold_Autofill/
├── autofill-extension/          # Chrome extension files
│   ├── manifest.json            # Extension manifest (Manifest V3)
│   ├── background.js            # Service worker for extension icon clicks
│   ├── content.js               # Content script for form filling
│   ├── data.json                # User data for autofill
│   └── utils.js                 # Utility functions (optional, included in content.js)
├── IMPLEMENTATION.md            # Implementation documentation
├── README.md                    # This file
└── test-data.json               # Original test data file (reference)
```

## Installation

1. Open Chrome and navigate to `chrome://extensions`
2. Enable "Developer mode" (toggle in top right)
3. Click "Load unpacked"
4. Select the `autofill-extension` folder
5. The extension will appear in your extensions list

## Usage

1. Navigate to a PTC Eightfold job application page:
   - Example: `https://ptc.eightfold.ai/careers/apply?pid=137477695724`
2. Click the extension icon in the Chrome toolbar
3. The extension will automatically fill the form fields across all steps
4. Review the filled form before submitting
5. Manually upload resume and cover letter files (browser security restriction)

## Files Description

- **manifest.json**: Extension configuration and permissions
- **background.js**: Handles extension icon clicks and injects content script
- **content.js**: Main autofill logic with field detection and form filling
- **data.json**: Contains user information used for autofill
- **IMPLEMENTATION.md**: Detailed documentation of approach, challenges, and limitations

## Requirements

- Chrome browser (or Chromium-based browser)
- Manifest V3 support
- Active internet connection for accessing PTC Eightfold website

## Notes

- File uploads (resume, cover letter) must be done manually
- Always review filled data before submission
- Check browser console for autofill progress and debugging information

