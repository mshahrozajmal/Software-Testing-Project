# Sauce Demo Cypress Project

This Cypress project contains end-to-end tests for the Sauce Demo sample website at https://www.saucedemo.com.

## Project structure

- `cypress.config.js` — Cypress configuration with `baseUrl`
- `cypress/e2e/login.cy.js` — Task 1 login tests (3 cases)
- `cypress/e2e/navigation.cy.js` — Task 1 navigation & form tests (3 cases)
- `cypress/e2e/assertions.cy.js` — Task 2 extra assertions / practice tests
- `cypress/support/commands.js` — custom `cy.login()` command
- `package.json` — project dependencies and runnable scripts

## Test coverage included

Task 1 — UI Test Suite (Functional Testing)

1. Login Test 1: valid username and password land on inventory page
2. Login Test 2: incorrect password shows an error message
3. Login Test 3: empty username and password show validation message
4. Navigation Test 1: click the cart icon and verify the cart page
5. Navigation Test 2: verify inventory then cart page navigation and headings
6. Form Test 1: complete the checkout form and verify checkout overview

Task 2 — Extra Assertions (optional / bonus)

- Check visibility of specific elements (logo, buttons)
- Use the sort dropdown and assert the page updates
- Log out and assert the login page returns
- Capture screenshots during a test run

## Run tests

Install dependencies once:

```powershell
npm install
```

Run the tests

Install dependencies once:

```powershell
npm install
```

Run all specs in headless mode:

```powershell
npm test
```

Run a single spec (example — login tests):

```powershell
npx cypress run --spec "cypress/e2e/login.cy.js"
```

Open Cypress interactive runner:

```powershell
npm run cypress:open
```

## Notes

Notes

- The tests use the built-in Sauce Demo credentials `standard_user / secret_sauce`.
- Screenshots produced by `cy.screenshot()` are saved to `cypress/screenshots/`.
- You can adapt or extend tests in `cypress/e2e/` as needed for your viva.

Recorded test run screenshot

If you want to include the terminal run screenshot in the repository, save the image as `cypress/screenshots/test-run.png` and it will be referenced here:

![Test run screenshot](cypress/screenshots/test-run.png)

If you attached a screenshot during this session, place that file at the path above to have it show in the README.
