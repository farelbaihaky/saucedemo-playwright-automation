# 📋 Checkout Test Cases - Manual Documentation

## Overview
This document maps manual test cases to automated Playwright tests for the Checkout feature.

---

## Positive Test Cases

| TC-ID | Test Case | Steps | Expected Result | Automated |
|-------|-----------|-------|-----------------|-----------|
| TC-C-001 | Complete Purchase | 1. Login<br>2. Add items to cart<br>3. Go to cart<br>4. Click checkout<br>5. Fill valid info<br>6. Continue to overview<br>7. Finish checkout | Order complete message displayed | ✅ `complete-purchase.spec.ts` |

---

## Negative Test Cases - Form Validation

| TC-ID | Test Case | Steps | Expected Result | Automated |
|-------|-----------|-------|-----------------|-----------|
| TC-C-002 | Empty First Name | 1. Proceed to checkout<br>2. Leave first name empty<br>3. Click Continue | Error: "First Name is required" | ✅ `form-validation.spec.ts` |
| TC-C-003 | Empty Last Name | 1. Proceed to checkout<br>2. Leave last name empty<br>3. Click Continue | Error: "Last Name is required" | ✅ `form-validation.spec.ts` |
| TC-C-004 | Empty Postal Code | 1. Proceed to checkout<br>2. Leave postal code empty<br>3. Click Continue | Error: "Postal Code is required" | ✅ `form-validation.spec.ts` |
| TC-C-005 | Very Long First Name | 1. Enter 256+ char first name<br>2. Click Continue | System handles gracefully | ✅ `form-validation.spec.ts` |
| TC-C-006 | Special Char First Name | 1. Enter `@#$%^&*()`<br>2. Click Continue | System handles gracefully | ✅ `form-validation.spec.ts` |
| TC-C-007 | Numeric First Name | 1. Enter `123456`<br>2. Click Continue | System handles gracefully | ✅ `form-validation.spec.ts` |
| TC-C-008 | Emoji First Name | 1. Enter `😀😁😂`<br>2. Click Continue | System handles gracefully | ✅ `form-validation.spec.ts` |
| TC-C-009 | Single Char Name | 1. Enter `A`<br>2. Click Continue | System handles gracefully | ✅ `form-validation.spec.ts` |

---

## Negative Test Cases - Security

| TC-ID | Test Case | Steps | Expected Result | Automated |
|-------|-----------|-------|-----------------|-----------|
| TC-C-010 | SQL Injection | 1. Enter `' OR '1'='1` in first name<br>2. Click Continue | No SQL error, handled gracefully | ✅ `security-tests.spec.ts` |
| TC-C-011 | XSS Injection | 1. Enter XSS payload in first name<br>2. Click Continue | Script should not execute | ✅ `security-tests.spec.ts` |
| TC-C-012 | HTML Injection | 1. Enter HTML tags in first name<br>2. Click Continue | HTML escaped or rejected | ✅ `security-tests.spec.ts` |
| TC-C-013 | Path Traversal | 1. Enter `../../etc/passwd` in postal code<br>2. Click Continue | Handled gracefully | ✅ `security-tests.spec.ts` |

---

## Negative Test Cases - Empty Cart

| TC-ID | Test Case | Steps | Expected Result | Automated |
|-------|-----------|-------|-----------------|-----------|
| TC-C-014 | Navigate to Empty Cart | 1. Login<br>2. Click cart icon | Cart page loads, empty | ✅ `empty-cart-checkout.spec.ts` |
| TC-C-015 | Checkout with Empty Cart | 1. Go to empty cart<br>2. Click checkout | Proceeds to checkout form | ✅ `empty-cart-checkout.spec.ts` |
| TC-C-016 | Empty Cart Overview | 1. Checkout with empty cart<br>2. Fill form<br>3. Continue | Overview shows no items | ✅ `empty-cart-checkout.spec.ts` |

---

## Summary

| Category | Total | Automated |
|----------|-------|-----------|
| Positive | 1 | 1 ✅ |
| Negative - Validation | 8 | 8 ✅ |
| Negative - Security | 4 | 4 ✅ |
| Negative - Empty Cart | 3 | 3 ✅ |
| **TOTAL** | **16** | **16 (100%)** |
