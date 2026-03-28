# 🎯 SauceDemo - Playwright E2E Test Automation

![Playwright Tests](https://img.shields.io/badge/Playwright-v1.50-45ba4b?logo=playwright&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?logo=javascript&logoColor=black)
![Tests](https://img.shields.io/badge/Tests-55%2B-blue)
![Coverage](https://img.shields.io/badge/Coverage-100%25-brightgreen)
![Allure](https://img.shields.io/badge/Report-Allure-orange?logo=allure&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-yellow)

**Professional QA Automation Portfolio** — A comprehensive end-to-end test automation framework for [SauceDemo](https://www.saucedemo.com) built with **Playwright** and **JavaScript**, demonstrating industry best practices, security testing, session optimization, and full CI/CD integration.

---

## 📋 Table of Contents

- [Features](#-features)
- [Technology Stack](#️-technology-stack)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Running Tests](#️-running-tests)
- [Test Coverage](#-test-coverage)
- [CI/CD Pipeline](#-cicd-pipeline)
- [Test Reports](#-test-reports)
- [Documentation](#-documentation)

---

## ✨ Features

### 🏗️ Architecture & Design
- ✅ **Page Object Model (POM)** — Maintainable and scalable test architecture with JavaScript classes
- ✅ **Data-Driven Testing** — JSON fixtures for flexible test data management
- ✅ **Feature-Based Organization** — Tests organized by feature → positive/negative
- ✅ **Global Setup (storageState)** — Login session reused across all test suites for faster execution
- ✅ **JavaScript (ES6+)** — Clean, readable code with modern JS syntax

### 🔒 Comprehensive Test Coverage
- ✅ **Positive Testing** — Happy path scenarios for all features
- ✅ **Negative Testing** — Error handling and edge cases
- ✅ **Security Testing** — SQL Injection, XSS prevention, input sanitization
- ✅ **Validation Testing** — Form validation and boundary conditions
- ✅ **Session Management** — Authentication and authorization tests

### 🚀 DevOps Integration
- ✅ **CI/CD Pipeline** — Automated testing with GitHub Actions
- ✅ **Allure Reporter** — Professional, interactive test reports
- ✅ **HTML Test Reports** — Built-in Playwright HTML reporter with traces
- ✅ **Screenshot & Video** — Automatic capture on test failure
- ✅ **Artifact Management** — Screenshots, videos, traces, and reports

### 📊 Professional Documentation
- ✅ **Manual Test Cases** — Before/After automation mapping
- ✅ **Test Coverage Matrix** — Feature → Manual → Automated mapping

---

## 🛠️ Technology Stack

| Technology | Purpose |
|-----------|---------|
| Playwright 1.50+ | E2E testing framework |
| JavaScript (ES6+) | Programming language |
| Page Object Model | Design pattern |
| Global Setup + storageState | Session reuse optimization |
| Allure Reporter | Professional interactive reports |
| Playwright HTML Reporter | Built-in reports with traces |
| GitHub Actions | CI/CD pipeline |
| JSON | Test data fixtures |
| dotenv | Environment variable management |

---

## 📁 Project Structure

```
saucedemo-playwright/
├── .github/
│   └── workflows/
│       └── playwright-tests.yml       # CI/CD configuration
├── tests/
│   ├── e2e/                           # Test specs organized by feature
│   │   ├── auth/
│   │   │   ├── login/
│   │   │   │   ├── positive/
│   │   │   │   │   └── valid-login.spec.js
│   │   │   │   └── negative/
│   │   │   │       ├── invalid-credentials.spec.js
│   │   │   │       ├── security-tests.spec.js
│   │   │   │       └── validation-tests.spec.js
│   │   │   └── logout/
│   │   │       ├── positive/
│   │   │       │   └── successful-logout.spec.js
│   │   │       └── negative/
│   │   │           └── unauthorized-access.spec.js
│   │   ├── cart/
│   │   │   ├── positive/
│   │   │   │   ├── add-to-cart.spec.js
│   │   │   │   └── remove-from-cart.spec.js
│   │   │   └── negative/
│   │   │       ├── edge-cases.spec.js
│   │   │       └── empty-cart.spec.js
│   │   ├── checkout/
│   │   │   ├── positive/
│   │   │   │   └── complete-purchase.spec.js
│   │   │   └── negative/
│   │   │       ├── form-validation.spec.js
│   │   │       ├── security-tests.spec.js
│   │   │       └── empty-cart-checkout.spec.js
│   │   ├── products/
│   │   │   ├── positive/
│   │   │   │   └── sort-products.spec.js
│   │   │   └── negative/
│   │   │       └── invalid-navigation.spec.js
│   │   └── session/
│   │       └── negative/
│   │           └── unauthorized-access.spec.js
│   ├── fixtures/                      # Test data (JSON)
│   │   ├── auth.json                  # Stored login session (storageState)
│   │   ├── loginData.json
│   │   ├── checkoutData.json
│   │   └── users.json
│   ├── global-setup.js                # Global login setup (storageState)
│   └── pages/                         # Page Object Model
│       ├── LoginPage.js
│       ├── InventoryPage.js
│       ├── CartPage.js
│       └── CheckoutPage.js
├── docs/
│   ├── manual-test-cases/
│   │   ├── login-test-cases.md
│   │   └── checkout-test-cases.md
│   └── test-scenarios/
│       └── feature-coverage.md
├── playwright.config.js               # Playwright configuration
├── package.json                       # Dependencies & scripts
└── .env                               # Environment variables
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** (v18 or higher)
- **npm**

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/farelbaihaky/saucedemo-playwright-automation.git
cd saucedemo-playwright
```

2. **Install dependencies**
```bash
npm install
```

3. **Install Playwright browsers**
```bash
npx playwright install --with-deps
```

4. **Verify installation**
```bash
npx playwright --version
```

---

## ▶️ Running Tests

### Run All Tests (Headless)
```bash
npm test
```

### Run with Specific Browser
```bash
# Chromium (default)
npm run test:chromium

# Firefox
npm run test:firefox

# WebKit (Safari)
npm run test:webkit
```

### Run with Browser Visible
```bash
npm run test:headed
```

### Run Specific Test Suites
```bash
# All authentication tests
npm run test:auth

# All cart tests
npm run test:cart

# All checkout tests
npm run test:checkout

# All product tests
npm run test:products

# All session tests
npm run test:session
```

### Run by Test Type
```bash
# All positive tests
npm run test:positive

# All negative tests
npm run test:negative

# All security tests
npm run test:security
```

### Debug Mode
```bash
# Step-through debugging with Playwright Inspector
npm run test:debug

# Interactive UI mode
npm run test:ui
```

### View Test Reports
```bash
# Playwright HTML Report
npm run test:report

# Allure Report (generate + open)
npm run test:allure
```

---

## 📊 Test Coverage

### Feature Coverage Summary

| Feature | Manual Test Cases | Automated Tests | Coverage |
|---------|:-:|:-:|:-:|
| Authentication (Login) | 13 | 13 | 100% ✅ |
| Authentication (Logout) | 5 | 5 | 100% ✅ |
| Cart Operations | 10 | 10 | 100% ✅ |
| Checkout Flow | 16 | 16 | 100% ✅ |
| Product Management | 9 | 9 | 100% ✅ |
| Session Management | 2 | 2 | 100% ✅ |
| **TOTAL** | **55** | **55** | **100% ✅** |

### Test Types Distribution

| Test Type | Count | Percentage |
|-----------|:-:|:-:|
| Positive Tests | 13 | 24% |
| Negative Tests | 42 | 76% |
| └─ Validation | 12 | 22% |
| └─ Security | 15 | 27% |
| └─ Edge Cases | 15 | 27% |

---

## 🔄 CI/CD Pipeline

### GitHub Actions Workflow

The project includes an automated CI/CD pipeline that runs on every push and pull request:

- ✅ **Automated Test Execution** — All tests run automatically
- ✅ **Multi-Browser Testing** — Chromium, Firefox, WebKit
- ✅ **Artifact Collection** — HTML reports, screenshots, videos, and traces
- ✅ **Status Badges** — Build status visible in README

**Configuration:** `.github/workflows/playwright-tests.yml`

---

## 📈 Test Reports

### Allure Report (Recommended)

Interactive, professional test reports with detailed analytics:

- ✅ Test execution summary & trends
- ✅ Pass/fail statistics with graphs
- ✅ Categorized failures
- ✅ Test duration analytics
- ✅ Environment information

```bash
npm run test:allure
```

### Playwright HTML Report

Built-in reports with trace viewer:

- ✅ Screenshots on failure
- ✅ Video recordings on failure
- ✅ Trace files for step-by-step debugging

```bash
npm run test:report
```

---

## 👨‍💻 Test Examples

### Global Setup — storageState Session Reuse
```javascript
// global-setup.js — runs ONCE before all tests
const { chromium } = require('@playwright/test');

module.exports = async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('https://www.saucedemo.com');
  await page.fill('#user-name', process.env.STANDARD_USER);
  await page.fill('#password', process.env.PASSWORD);
  await page.click('#login-button');
  await page.context().storageState({ path: './tests/fixtures/auth.json' });
  await browser.close();
};
```

### Security Testing
```javascript
test('Should prevent SQL injection in login form', async ({ page }) => {
  const { username, password, expectedError } = loginData.securityTests.sqlInjection;
  await loginPage.submitLogin(username, password);
  await loginPage.verifyLoginError(expectedError);

  // Assertion: Should not bypass authentication
  await expect(page).not.toHaveURL(/.*inventory\.html/);
});
```

### Data-Driven Testing
```javascript
for (const user of loginData.invalidUsers) {
  test(`Should show error for user: ${user.username}`, async () => {
    await loginPage.submitLogin(user.username, user.password);
    await loginPage.verifyLoginError(user.expectedError);
  });
}
```

### Page Object Model
```javascript
class LoginPage {
  constructor(page) {
    this.page = page;
    this.usernameInput = page.locator('#user-name');
    this.passwordInput = page.locator('#password');
    this.loginBtn = page.locator('#login-button');
  }

  async submitLogin(username, password) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginBtn.click();
  }
}
```

---

## 🏆 Key Highlights

### Why This Portfolio Stands Out

| Aspect | Description |
|--------|-------------|
| 🧠 **QA Mindset** | Manual test cases → Automation demonstrates testing thought process |
| 💼 **Professional Code** | JavaScript POM pattern, clean architecture, industry best practices |
| ⚡ **Performance** | Global Setup + storageState reuses login session — no repeated logins |
| 🔒 **Security Focus** | SQL injection, XSS, input validation, path traversal testing |
| ⚙️ **DevOps Ready** | Full CI/CD integration with GitHub Actions |
| 📊 **100% Coverage** | All features comprehensively tested with 55+ test cases |
| 📝 **Documentation** | Clear, professional documentation with coverage matrix |
| 🎨 **Maintainable** | Easy to scale and modify for new features |

---

## 📝 License

This project is created for portfolio and educational purposes.

---

## 👤 Author

**Farel Baihaky**

- 💼 LinkedIn: [https://www.linkedin.com/in/farelbaihaky/](https://www.linkedin.com/in/farelbaihaky/)
- 📧 Email: farelbaihaky@gmail.com

---

## 🙏 Acknowledgments

- [Playwright](https://playwright.dev/) — Amazing testing framework by Microsoft
- [SauceDemo](https://www.saucedemo.com/) — Test application by Sauce Labs
- [Allure Framework](https://allurereport.org/) — Professional test reporting

---

⭐ **If you found this helpful, please give it a star!**

> *Made with ❤️ for QA Automation Excellence*
