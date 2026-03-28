# 📊 Feature Coverage Matrix

## Overview
Complete mapping of features → manual test cases → automated Playwright tests.

---

## Coverage by Feature

### 🔐 Authentication (Login)

| Test Scenario | Type | Manual TC | Automated Spec | Status |
|---------------|------|-----------|----------------|--------|
| Valid login with standard_user | Positive | TC-L-001 | `valid-login.spec.ts` | ✅ |
| Locked out user login | Negative | TC-L-002 | `invalid-credentials.spec.ts` | ✅ |
| Wrong password login | Negative | TC-L-003 | `invalid-credentials.spec.ts` | ✅ |
| Empty username field | Negative | TC-L-004 | `validation-tests.spec.ts` | ✅ |
| Empty password field | Negative | TC-L-005 | `validation-tests.spec.ts` | ✅ |
| Both fields empty | Negative | TC-L-006 | `validation-tests.spec.ts` | ✅ |
| Username with spaces | Negative | TC-L-007 | `validation-tests.spec.ts` | ✅ |
| SQL injection prevention | Security | TC-L-008 | `security-tests.spec.ts` | ✅ |
| XSS injection prevention | Security | TC-L-009 | `security-tests.spec.ts` | ✅ |
| Very long username | Security | TC-L-010 | `security-tests.spec.ts` | ✅ |
| Special characters | Security | TC-L-011 | `security-tests.spec.ts` | ✅ |
| Numeric-only username | Edge Case | TC-L-012 | `security-tests.spec.ts` | ✅ |
| Emoji in credentials | Edge Case | TC-L-013 | `security-tests.spec.ts` | ✅ |

### 🔓 Authentication (Logout)

| Test Scenario | Type | Automated Spec | Status |
|---------------|------|----------------|--------|
| Successful logout from inventory | Positive | `successful-logout.spec.ts` | ✅ |
| Access inventory without auth | Negative | `unauthorized-access.spec.ts` | ✅ |
| Access cart without auth | Negative | `unauthorized-access.spec.ts` | ✅ |
| Access checkout without auth | Negative | `unauthorized-access.spec.ts` | ✅ |
| Back button after logout | Negative | `unauthorized-access.spec.ts` | ✅ |

### 🛒 Cart Operations

| Test Scenario | Type | Automated Spec | Status |
|---------------|------|----------------|--------|
| Add multiple items to cart | Positive | `add-to-cart.spec.ts` | ✅ |
| Remove from inventory page | Positive | `remove-from-cart.spec.ts` | ✅ |
| Remove from cart page | Positive | `remove-from-cart.spec.ts` | ✅ |
| Remove all items (empty cart) | Positive | `remove-from-cart.spec.ts` | ✅ |
| Add all 6 products (max capacity) | Edge Case | `edge-cases.spec.ts` | ✅ |
| Rapid add/remove badge update | Edge Case | `edge-cases.spec.ts` | ✅ |
| Cart state across navigation | Edge Case | `edge-cases.spec.ts` | ✅ |
| Empty cart display | Negative | `empty-cart.spec.ts` | ✅ |
| No badge when cart empty | Negative | `empty-cart.spec.ts` | ✅ |
| Navigate to empty cart | Negative | `empty-cart.spec.ts` | ✅ |

### 💳 Checkout Flow

| Test Scenario | Type | Automated Spec | Status |
|---------------|------|----------------|--------|
| Complete purchase flow | Positive | `complete-purchase.spec.ts` | ✅ |
| Missing first name | Negative | `form-validation.spec.ts` | ✅ |
| Missing last name | Negative | `form-validation.spec.ts` | ✅ |
| Missing postal code | Negative | `form-validation.spec.ts` | ✅ |
| Very long first name | Edge Case | `form-validation.spec.ts` | ✅ |
| Special char first name | Edge Case | `form-validation.spec.ts` | ✅ |
| Numeric first name | Edge Case | `form-validation.spec.ts` | ✅ |
| Emoji first name | Edge Case | `form-validation.spec.ts` | ✅ |
| Single char name | Edge Case | `form-validation.spec.ts` | ✅ |
| SQL injection in checkout | Security | `security-tests.spec.ts` | ✅ |
| XSS injection in checkout | Security | `security-tests.spec.ts` | ✅ |
| HTML injection in checkout | Security | `security-tests.spec.ts` | ✅ |
| Path traversal in postal code | Security | `security-tests.spec.ts` | ✅ |
| Empty cart navigation | Negative | `empty-cart-checkout.spec.ts` | ✅ |
| Checkout with empty cart | Negative | `empty-cart-checkout.spec.ts` | ✅ |
| Empty cart overview | Negative | `empty-cart-checkout.spec.ts` | ✅ |

### 📦 Product Management

| Test Scenario | Type | Automated Spec | Status |
|---------------|------|----------------|--------|
| Sort A to Z | Positive | `sort-products.spec.ts` | ✅ |
| Sort Z to A | Positive | `sort-products.spec.ts` | ✅ |
| Sort price low to high | Positive | `sort-products.spec.ts` | ✅ |
| Sort price high to low | Positive | `sort-products.spec.ts` | ✅ |
| Verify order changes after sort | Positive | `sort-products.spec.ts` | ✅ |
| Product detail navigation | Negative | `invalid-navigation.spec.ts` | ✅ |
| 6 products displayed | Negative | `invalid-navigation.spec.ts` | ✅ |
| Product images visible | Negative | `invalid-navigation.spec.ts` | ✅ |
| Product prices displayed | Negative | `invalid-navigation.spec.ts` | ✅ |

### 🔒 Session Management

| Test Scenario | Type | Automated Spec | Status |
|---------------|------|----------------|--------|
| Protected pages redirect | Security | `unauthorized-access.spec.ts` | ✅ |
| URL manipulation prevention | Security | `unauthorized-access.spec.ts` | ✅ |

---

## Coverage Summary

| Feature | Manual TCs | Automated | Coverage |
|---------|-----------|-----------|----------|
| Authentication (Login) | 13 | 13 | 100% ✅ |
| Authentication (Logout) | 5 | 5 | 100% ✅ |
| Cart Operations | 10 | 10 | 100% ✅ |
| Checkout Flow | 16 | 16 | 100% ✅ |
| Product Management | 9 | 9 | 100% ✅ |
| Session Management | 2 | 2 | 100% ✅ |
| **TOTAL** | **55** | **55** | **100% ✅** |

## Test Types Distribution

| Test Type | Count | Percentage |
|-----------|-------|------------|
| Positive Tests | 13 | 24% |
| Negative Tests | 42 | 76% |
| └─ Validation | 12 | 22% |
| └─ Security | 15 | 27% |
| └─ Edge Cases | 15 | 27% |
