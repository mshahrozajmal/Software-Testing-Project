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

Task 2 — Extra Assertions and Aliases

Task 2 is implemented in `cypress/e2e/assertions.cy.js` and uses the shared custom login command in `cypress/support/commands.js`.

This spec covers:
- Assertion practice with three different assertion types — `be.visible` on the login logo, `have.text` on the logo's "Swag Labs" label, and `have.attr` on the username field placeholder
- Negative assertion that the error message does not exist before login (`not.exist`)
- Alias practice — saving the username field and login button as aliases with `.as()` and reusing them via `@alias`
- Custom command (`cy.login()`) defined in `cypress/support/commands.js` and reused in a test
- A `beforeEach()` hook that calls `cy.visit('/')` so navigation is not repeated in every test

## Run Task 2 tests

Install dependencies once:

```powershell
npm install
```

Run all specs in headless mode:

```powershell
npm test
```

Run only Task 2:

```powershell
npx cypress run --spec "cypress/e2e/assertions.cy.js"
```

Open Cypress interactive runner:

```powershell
npm run cypress:open
```

## Difficulty and solution

One thing I found difficult was asserting the login button text because the app renders it as an input value rather than a visible button label. I solved it by checking the `value` attribute on `[data-test="login-button"]` instead of using `have.text`. I also used aliases to keep the Task 2 spec readable and avoid repeating selectors. This made the test easier to maintain and kept the custom command reusable across the project.

## Notes

Notes

- The tests use the built-in Sauce Demo credentials `standard_user / secret_sauce`.
- Screenshots produced by `cy.screenshot()` are saved to `cypress/screenshots/`.
- You can adapt or extend tests in `cypress/e2e/` as needed for your viva.

Task 2 Reflection

One of the more challenging parts was using aliases while still keeping the test easy to read. I solved it by naming the alias clearly (`@usernameInput` and `@loginButton`) so I could reuse elements later without repeating selectors. Another useful step was putting `cy.visit('/')` in `beforeEach()` to keep the spec clean and avoid repeating navigation steps. This made the Task 2 file more professional and easier to review.

Recorded test run screenshot

If you want to include the terminal run screenshot in the repository, save the image as `cypress/screenshots/test-run.png` and it will be referenced here:

![Test run screenshot](cypress/screenshots/test-run.png)

If you attached a screenshot during this session, place that file at the path above to have it show in the README.
