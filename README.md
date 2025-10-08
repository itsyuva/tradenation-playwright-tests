# Trade Nation UI Tests (Playwright + TypeScript)

Playwright test framework built with TypeScript and Page Object Model for Trade Nation website testing.

## Project Structure
```
TradeNationTests/
├── pages/              # Page Object Models
│   ├── base-page.ts    # Base page with common methods
│   ├── home-page.ts    # Home page objects and methods
│   └── login-page.ts   # Login page objects and methods
├── tests/              # Test specifications
│   ├── home-page.spec.ts      # Test1 - TradeNationHomePage (Positive)
│   └── google-login.spec.ts   # Test2 - GoogleInvalidLogin (Negative)
├── utils/              # Utility files
│   └── constants.ts    # Constants and configuration
├── playwright.config.ts # Playwright configuration
├── tsconfig.json       # TypeScript configuration
└── package.json        # Project dependencies
```

## Test Cases

### Test1 - TradeNationHomePage (Positive Test)
- Navigates to https://tradenation.com/en-gb/markets/#forex
- Clicks on the 'Trade Nation' logo at the top of the page
- Confirms and displays the current page title

### Test2 - GoogleInvalidLogin (Negative Test)
- Clicks on 'Sign up / Log in' link at the top of the page
- Clicks on the 'log in here' link
- Clicks on 'Log in with Google' button on https://tradenation.com/login
- Validates with invalid credentials and displays the validation message

## Configuration
- **Viewport**: Desktop (1280x800)
- **Browser**: Chromium
- **Language**: TypeScript
- **Pattern**: Page Object Model

## Installation

### Prerequisites
- Node.js (v14 or higher)
- npm (comes with Node.js)

### Setup Steps
```bash
# Install dependencies
npm install
npx playwright install
```

## Running Tests

### Run all tests
```bash
npx playwright test
```

### Run specific test file
```bash
# Run Test1 - TradeNationHomePage
npx playwright test tests/home-page.spec.ts

# Run Test2 - GoogleInvalidLogin
npx playwright test tests/google-login.spec.ts
```

### Run tests in headed mode (see browser)
```bash
npx playwright test --headed
```

### Run tests in UI mode (interactive)
```bash
npx playwright test --ui
```

### Debug tests
```bash
npx playwright test --debug
```

## View Test Reports

### HTML Report
```bash
npx playwright show-report
```

## Test Features

- **Page Object Model**: Clean separation of test logic and page elements
- **Cookie Handling**: Automatic cookie acceptance for seamless testing
- **Responsive Testing**: Tests run with desktop viewport (1280x800)
- **Error Handling**: Comprehensive error messages and validation
- **Screenshots**: Captured on test failure
- **Video Recording**: Retained on test failure
- **Trace**: Available on first retry for debugging

## Troubleshooting

### Tests failing due to timeouts
- Increase timeout in `playwright.config.ts`
- Check network connectivity
- Verify website is accessible

### Element not found errors
- Check if page structure has changed
- Update selectors in page object files
- Use Playwright Inspector: `npx playwright test --debug`
