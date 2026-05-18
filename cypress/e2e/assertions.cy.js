/// <reference types="cypress" />

describe('Task 2 - Assertions, Aliases & Custom Commands', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('Assertion Practice (be.visible): login logo should be visible', () => {
    cy.get('.login_logo').should('be.visible');
  });

  it('Assertion Practice (have.text): login logo should display Swag Labs', () => {
    cy.get('.login_logo').should('have.text', 'Swag Labs');
  });

  it('Assertion Practice (have.attr): username field should have placeholder attribute', () => {
    cy.get('#user-name').should('have.attr', 'placeholder', 'Username');
  });

  it('Assertion Practice (bonus): login button input should have value "Login"', () => {
    cy.get('[data-test="login-button"]').should('have.value', 'Login');
  });

  it('Negative Assertion: error message should not exist before login', () => {
    cy.get('[data-test="error"]').should('not.exist');
  });

  it('Alias Practice: save username field and reuse it later', () => {
    cy.get('#user-name').as('usernameInput');
    cy.get('@usernameInput').type('standard_user');
    cy.get('@usernameInput').should('have.value', 'standard_user');
    cy.get('#password').type('secret_sauce');
    cy.get('[data-test="login-button"]').as('loginButton');
    cy.get('@loginButton').click();
    cy.get('.title').should('have.text', 'Products');
  });

  it('Custom Command: use cy.login() and verify inventory page', () => {
    cy.login();
    cy.get('.title').should('have.text', 'Products');
  });
});
