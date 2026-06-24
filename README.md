# Playwright QA Assignment

## Overview

This project contains UI and API automation tests implemented using Playwright with JavaScript.

### UI Automation

Target Website: https://www.saucedemo.com

Covered Scenarios:

* Standard user can log in successfully.
* Sort products by Price (Low to High) and verify the first product has the lowest price.
* Add two products to cart and verify cart count.
* Complete checkout flow successfully.

### API Automation

Target API: https://reqres.in

Covered Scenarios:

* GET /api/users?page=2

  * Verify status code is 200.
  * Verify response contains a data array.
  * Verify each user contains:

    * id
    * email
    * first_name
    * last_name

* POST /api/users

  * Verify status code is 201.
  * Verify created user details are returned.

## Project Structure

```text
QA_ASSIGNMENT
│
├── pages
│   ├── LoginPage.js
│   ├── ProductsPage.js
│   ├── CheckoutPage.js
│   └── UsersAPI.js
│
├── tests
│   ├── ui
│   │   ├── login.spec.js
│   │   ├── cart.spec.js
│   │   └── checkout.spec.js
│   │
│   └── api
│       └── users.spec.js
│
├── playwright.config.js
├── package.json
└── README.md
```

## Prerequisites

* Node.js
* npm

## Installation

Install dependencies:

```bash
npm install
```

Install Playwright browsers:

```bash
npx playwright install
```

## Running Tests

Run all tests:

```bash
npx playwright test
```

Run UI tests only:

```bash
npx playwright test tests/ui
```

Run API tests only:

```bash
npx playwright test tests/api
```

Run tests in headed mode:

```bash
npx playwright test --headed
```

View HTML report:

```bash
npx playwright show-report
```

## Framework Design

* Page Object Model (POM) is used to improve maintainability and readability.
* Playwright semantic locators and data-test attributes are preferred over fragile CSS/XPath selectors.
* Tests are independent and can run in parallel.
* Assertions focus on a single behavior per test.
