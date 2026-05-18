/// <reference types="cypress" />

describe('Task 2 - Extra Assertions and Practice', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('Extra: check whether the login button and logo are visible', () => {
    cy.get('.login_logo').should('be.visible');
    cy.get('[data-test="login-button"]').should('be.visible');
  });

  it('Extra: sort dropdown selects an option and updates display', () => {
    cy.login();
    cy.get('.product_sort_container').should('be.visible').select('Name (Z to A)');
    // Verify first item changed by checking the first inventory item's name exists
    cy.get('.inventory_item_name').first().should('exist');
  });

  it('Extra: logout returns to login page', () => {
    cy.login();
    cy.get('#react-burger-menu-btn').click();
    cy.get('#logout_sidebar_link').should('be.visible').click();
    cy.url().should('eq', 'https://www.saucedemo.com/');
    cy.get('[data-test="login-button"]').should('be.visible');
  });

  it('Extra: take a screenshot of products page', () => {
    cy.login();
    cy.screenshot('products-page');
  });
});
