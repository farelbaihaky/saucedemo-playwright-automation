# 📋 Login Test Cases - Manual Documentation

## Overview
This document maps manual test cases to automated Playwright tests for the Login feature.

---

## Positive Test Cases

| TC-ID | Test Case | Steps | Expected Result | Automated |
|-------|-----------|-------|-----------------|-----------|
| TC-L-001 | Valid Login | 1. Navigate to login page<br>2. Enter valid username<br>3. Enter valid password<br>4. Click Login | Redirect to inventory page, product list visible | ✅ `valid-login.spec.ts` |

---

## Negative Test Cases - Invalid Credentials

| TC-ID | Test Case | Steps | Expected Result | Automated |
|-------|-----------|-------|-----------------|-----------|
| TC-L-002 | Locked Out User | 1. Enter locked_out_user<br>2. Enter valid password<br>3. Click Login | Error: "Sorry, this user has been locked out." | ✅ `invalid-credentials.spec.ts` |
| TC-L-003 | Wrong Password | 1. Enter valid username<br>2. Enter wrong password<br>3. Click Login | Error: "Username and password do not match" | ✅ `invalid-credentials.spec.ts` |

---

## Negative Test Cases - Validation

| TC-ID | Test Case | Steps | Expected Result | Automated |
|-------|-----------|-------|-----------------|-----------|
| TC-L-004 | Empty Username | 1. Leave username empty<br>2. Enter password<br>3. Click Login | Error: "Username is required" | ✅ `validation-tests.spec.ts` |
| TC-L-005 | Empty Password | 1. Enter username<br>2. Leave password empty<br>3. Click Login | Error: "Password is required" | ✅ `validation-tests.spec.ts` |
| TC-L-006 | Both Fields Empty | 1. Leave both fields empty<br>2. Click Login | Error: "Username is required" | ✅ `validation-tests.spec.ts` |
| TC-L-007 | Username with Spaces | 1. Enter "  standard_user  "<br>2. Enter valid password<br>3. Click Login | Error: "Username and password do not match" | ✅ `validation-tests.spec.ts` |

---

## Negative Test Cases - Security

| TC-ID | Test Case | Steps | Expected Result | Automated |
|-------|-----------|-------|-----------------|-----------|
| TC-L-008 | SQL Injection | 1. Enter `' OR '1'='1` in both fields<br>2. Click Login | Error shown, no auth bypass | ✅ `security-tests.spec.ts` |
| TC-L-009 | XSS Injection | 1. Enter `<script>alert('XSS')</script>`<br>2. Click Login | Error shown, no script execution | ✅ `security-tests.spec.ts` |
| TC-L-010 | Very Long Username | 1. Enter 300+ char username<br>2. Click Login | Error shown, handled gracefully | ✅ `security-tests.spec.ts` |
| TC-L-011 | Special Characters | 1. Enter `user!@#$%^&*()`<br>2. Click Login | Error shown | ✅ `security-tests.spec.ts` |
| TC-L-012 | Numeric Username | 1. Enter `123456`<br>2. Click Login | Error shown | ✅ `security-tests.spec.ts` |
| TC-L-013 | Emoji Username | 1. Enter `😀😁😂`<br>2. Click Login | Error shown | ✅ `security-tests.spec.ts` |

---

## Summary

| Category | Total | Automated |
|----------|-------|-----------|
| Positive | 1 | 1 ✅ |
| Negative - Credentials | 2 | 2 ✅ |
| Negative - Validation | 4 | 4 ✅ |
| Negative - Security | 6 | 6 ✅ |
| **TOTAL** | **13** | **13 (100%)** |
