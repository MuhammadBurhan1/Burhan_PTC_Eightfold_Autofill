# Data Fields to be Filled

This document outlines all the fields that the extension attempts to fill across the 10 steps of the PTC Eightfold application form.

## Current Data in `data.json`

```json
{
  "resumeUrl": "https://example.com/resume.pdf",
  "firstName": "John",
  "lastName": "Doe",
  "email": "john.doe@example.com",
  "phoneType": "mobile",
  "phoneNumber": "5551234567",
  "commonQuestions": {
    "howDidYouHear": "LinkedIn"
  },
  "fullName": "John Michael Doe",
  "lastUpdated": "2025-01-08",
  "disabilityStatus": "No",
  "veteranStatus": "Not a Veteran",
  "willingToRelocate": true,
  "coverLetterUrl": "https://example.com/coverletter.pdf",
  "currentAddress": {
    "street": "123 Main Street",
    "city": "San Francisco",
    "state": "California",
    "zipCode": "94101",
    "country": "United States"
  },
  "desiredSalary": "150000",
  "remoteWorkPreference": "hybrid",
  "authorizedToWork": true,
  "requireSponsorship": false
}
```

## Fields to Fill by Step

### Step 1: Resume
- ❌ **Resume File Upload** - *Cannot be automated (browser security)*
  - Data: `resumeUrl` (for reference only)
  - **Action Required**: User must manually upload resume file

### Step 2: Contact Information
- ✅ **First Name** → `data.firstName` = "John"
- ✅ **Last Name** → `data.lastName` = "Doe"
- ✅ **Email Address** → `data.email` = "john.doe@example.com"
- ✅ **Phone Type** → `data.phoneType` = "mobile" (if dropdown exists)
- ✅ **Phone Number** → `data.phoneNumber` = "5551234567"

### Step 3: Source
- ✅ **How did you hear about this position?** → `data.commonQuestions.howDidYouHear` = "LinkedIn"
  - Extension will click on option matching "LinkedIn"

### Step 4: Voluntary Self-Identification of Disability
- ✅ **Full Name** → `data.fullName` = "John Michael Doe"
- ✅ **Date** → `data.lastUpdated` = "2025-01-08" (if date field exists)
- ✅ **Disability Status** → `data.disabilityStatus` = "No"
  - Extension will click on option matching "No"

### Step 5: Veteran's Self-Identification
- ✅ **Veteran Status** → `data.veteranStatus` = "Not a Veteran"
  - Extension will click on option matching "Not a Veteran"

### Step 6: Relocation
- ✅ **Willing to Relocate** → `data.willingToRelocate` = `true`
  - Extension will click "Yes" (since value is `true`)

### Step 7: Cover Letter
- ❌ **Cover Letter File Upload** - *Cannot be automated (browser security)*
  - Data: `coverLetterUrl` (for reference only)
  - **Action Required**: User must manually upload cover letter file

### Step 8: Address
- ✅ **Street Address** → `data.currentAddress.street` = "123 Main Street"
- ✅ **City** → `data.currentAddress.city` = "San Francisco"
- ✅ **State** → `data.currentAddress.state` = "California"
- ✅ **Postal Code** → `data.currentAddress.zipCode` = "94101"
- ✅ **Country** → `data.currentAddress.country` = "United States"

### Step 9: Application Questions
- ✅ **Salary Expectations** → `data.desiredSalary` = "150000"
- ✅ **Remote Work Preference** → `data.remoteWorkPreference` = "hybrid"
  - Extension will click on option matching "hybrid"

### Step 10: Position-Specific Questions
- ✅ **Legal Permit to Work** → `data.authorizedToWork` = `true`
  - Extension will click "Yes" (since value is `true`)
- ✅ **Sponsorship Requirement** → `data.requireSponsorship` = `false`
  - Extension will click "No" (since value is `false`)

## Field Coverage Summary

| Step | Fields | Status |
|------|--------|--------|
| Step 1: Resume | Resume upload | ❌ Manual (security) |
| Step 2: Contact Info | First Name, Last Name, Email, Phone Type, Phone Number | ✅ Automated |
| Step 3: Source | How did you hear | ✅ Automated |
| Step 4: Disability | Full Name, Date, Disability Status | ✅ Automated |
| Step 5: Veteran | Veteran Status | ✅ Automated |
| Step 6: Relocation | Willing to Relocate | ✅ Automated |
| Step 7: Cover Letter | Cover letter upload | ❌ Manual (security) |
| Step 8: Address | Street, City, State, Zip, Country | ✅ Automated |
| Step 9: Questions | Salary, Remote Work | ✅ Automated |
| Step 10: Position | Work Permit, Sponsorship | ✅ Automated |

**Total Fillable Fields**: ~18 fields
**Automated**: ~16 fields (89%)
**Manual**: 2 fields (resume & cover letter uploads)

## How to Update Data

To change the data being filled:

1. Open `autofill-extension/data.json`
2. Update the values with your actual information
3. Save the file
4. Reload the extension in Chrome (`chrome://extensions` → Reload icon)

## Data Format Notes

- **Boolean values** (`true`/`false`): Converted to "Yes"/"No" clicks
- **String values**: Filled directly into text inputs
- **Date format**: Use YYYY-MM-DD format if needed
- **Phone numbers**: Can include or exclude formatting
- **Salary**: Can be number or string (e.g., "150000" or "150,000")

## Testing

After updating `data.json`, test the extension by:
1. Reloading the extension
2. Opening the PTC application page
3. Clicking the extension icon
4. Checking browser console for fill progress
5. Verifying all fields are filled correctly

