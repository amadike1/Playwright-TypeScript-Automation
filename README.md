# Professional Automation Framework

A Playwright-based test automation framework built with TypeScript, using the Page Object Model (POM) pattern to test the [Automation Exercise](https://automationexercise.com) demo e-commerce website.

---

## What This Framework Does

This project automates end-to-end user journeys on a practice e-commerce site. It covers the complete customer lifecycle from account registration through product purchase and payment:

- **User Registration** — Create a new account, fill in personal and address details, verify account creation
- **User Login** — Log in with registered credentials
- **Product Catalog** — Browse products, view product details, search for items
- **Shopping Cart** — Add products to cart, proceed to checkout
- **Checkout & Payment** — Place an order and enter payment information
- **Subscription** — Subscribe to the website newsletter
- **Navigation** — Verify test cases page, scroll up/down functionality

---

## Tech Stack

| Tool | Purpose |
|------|---------|
| [Playwright Test](https://playwright.dev/) | End-to-end browser automation and test runner |
| [TypeScript](https://www.typescriptlang.org/) | Type-safe language for writing tests |
| [Node.js](https://nodejs.org/) | Runtime environment |
| GitHub Actions | CI/CD (see `.github/workflows/playwright.yml`) |

Target browser: **Chromium (Desktop Chrome)**  
Target site: `https://automationexercise.com`

---

## Project Structure

```
Professional-Automation-Framework/
├── .github/
│   └── workflows/
│       └── playwright.yml        # CI pipeline configuration
├── node_modules/                 # Installed dependencies (not committed)
├── playwright-report/            # HTML test report output (generated)
├── test-results/                 # Test artifacts and traces (generated)
├── tests/
│   ├── Pages/                    # Page Object Model classes
│   │   ├── BasePage.ts           # Base page with shared helpers (navigate, scroll, wait)
│   │   ├── HomePage.ts           # Homepage navigation (signup/login, products, cart)
│   │   ├── LoginPage.ts          # Login form
│   │   ├── RegisterPage.ts       # User registration form (step 1)
│   │   ├── AccountInformationPage.ts  # Account details form (step 2 of registration)
│   │   ├── ProductsPage.ts       # Product search and listing
│   │   ├── CartPage.ts           # Shopping cart and checkout flow
│   │   ├── CheckoutPage.ts       # Order placement
│   │   ├── CommonPage.ts         # Newsletter subscription and scroll controls
│   │   ├── ContactUsPage.ts      # Contact form page object
│   │   └── PaymentPage.ts        # Credit card payment form
│   └── specs/                    # Test specifications
│       ├── Auth.spec.ts          # Test Case 1: Register User; Test Case 2: Login User
│       ├── Cart.spec.ts          # Test Case 10: Verify Subscription in Home page footer
│       ├── Catalog.spec.ts       # Test Case 8 & 9: Verify Products and Search
│       ├── E2E_Workflow.spec.ts  # Full end-to-end flow: Register → Buy → Pay
│       ├── Misc.spec.ts          # Test Case 25: Scroll Up and Down
│       ├── PlaceOrder.spec.ts    # Test Case 15: Place Order - Register Before Checkout
│       └── TestCases.spec.ts     # Test Case 7: Verify Test Cases Page
├── playwright.config.ts          # Playwright configuration (base URL, browsers, reporter)
├── tsconfig.json                 # TypeScript compiler configuration
├── package.json                  # Project dependencies and scripts
├── package-lock.json             # Locked dependency versions
└── .gitignore                    # Files ignored by Git
```

---

## Page Object Model (POM)

The framework uses the **Page Object Model** design pattern. Each page of the website has a corresponding TypeScript class that:

- Stores the page's UI element selectors (locators)
- Provides methods that perform actions on those elements (click, fill, select, etc.)

This keeps test code readable and maintainable. If a website element changes, you only update the Page class — not every test that uses it.

**Example** — `PaymentPage.ts` defines locators for the cardholder name, card number, CVC, expiry month/year, and the pay button, plus a `fillPaymentDetails()` method that fills all fields and clicks pay in one call.

---

## Test Specifications

| Spec File | What It Covers | Status |
|-----------|---------------|--------|
| `Auth.spec.ts` | Register a new user (Test Case 1); Log in with correct credentials (Test Case 2, skipped) | Active |
| `Cart.spec.ts` | Newsletter subscription from the home page footer (Test Case 10) | Active |
| `Catalog.spec.ts` | Browse products, view product details, search for "blue top" (Test Cases 8 & 9) | Active |
| `E2E_Workflow.spec.ts` | Complete flow: register → log in → add product to cart → checkout → pay | Active |
| `Misc.spec.ts` | Scroll to bottom and back up (Test Case 25) | Active |
| `PlaceOrder.spec.ts` | Register before checkout and place an order (Test Case 15) | Active |
| `TestCases.spec.ts` | Navigate to the Test Cases page (Test Case 7) | Active |

---

## Getting Started

### Prerequisites

- Node.js (version 18 or newer recommended)
- npm (comes with Node.js)

### Installation

Clone the repository and install dependencies:

```bash
npm install
```

### Running Tests

Run all tests:

```bash
npx playwright test
```

Run a specific test file:

```bash
npx playwright test tests/specs/E2E_Workflow.spec.ts
```

Run tests in headed mode (watch the browser):

```bash
npx playwright test --headed
```

Run tests on a specific browser:

```bash
npx playwright test --project=chromium
```

### Viewing Test Reports

After running tests, open the HTML report:

```bash
npx playwright show-report
```

---

## CI Pipeline

GitHub Actions runs the test suite on every push and pull request via `.github/workflows/playwright.yml`. Tests run in Chromium and produce HTML reports and traces for failed runs.

---

## Notes

- The `package.json` does not define custom npm scripts. Tests are invoked directly via `npx playwright test`.
- TypeScript is used for type safety, but `typescript` is not listed as a devDependency (type-checking is handled by Playwright's built-in TS support).
- Test data such as emails is generated dynamically using `Date.now()` to avoid duplicate user conflicts.
- Failed tests generate trace files and screenshots in `test-results/` for debugging.