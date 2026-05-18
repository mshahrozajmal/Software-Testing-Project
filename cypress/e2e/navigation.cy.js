/// <reference types="cypress" />

describe('Task 1 - Navigation and Form Tests', () => {
  beforeEach(() => {
    cy.login();
    cy.url().should('include', '/inventory.html');
  });

  it('Navigation Test 1: Click cart link and assert cart page opens', () => {
    cy.get('.shopping_cart_link').should('be.visible').click();
    cy.url().should('include', '/cart.html');
    cy.get('.title').should('have.text', 'Your Cart');
  });

  it('Navigation Test 2: Visit inventory then cart sequentially and assert headings', () => {
    cy.url().should('include', '/inventory.html');
    cy.get('.title').should('have.text', 'Products');

    cy.get('.shopping_cart_link').click();
    cy.url().should('include', '/cart.html');
    cy.get('.title').should('have.text', 'Your Cart');
  });

  it('Form Test 1: Fill checkout form and assert checkout overview page', () => {
    cy.contains('.inventory_item', 'Sauce Labs Backpack').find('button').click();
    cy.get('.shopping_cart_link').click();
    cy.get('[data-test="checkout"]').click();

    cy.get('[data-test="firstName"]').should('be.visible').type('Test');
    cy.get('[data-test="lastName"]').type('User');
    cy.get('[data-test="postalCode"]').type('12345');
    cy.get('[data-test="continue"]').click();

    cy.url().should('include', '/checkout-step-two.html');
    cy.get('.title').should('have.text', 'Checkout: Overview');
  });
});
