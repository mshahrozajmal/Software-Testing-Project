/// <reference types="cypress" />

describe('Task 1 - Login Tests', () => {
	beforeEach(() => {
		cy.visit('/');
	});

	it('Login Test 1: Enter valid username and password and land on inventory', () => {
		cy.get('#user-name').should('be.visible').type('standard_user');
		cy.get('#password').should('be.visible').type('secret_sauce');
		cy.get('[data-test="login-button"]').click();

		cy.url().should('include', '/inventory.html');
		cy.get('.title').should('have.text', 'Products');
	});

	it('Login Test 2: Enter incorrect password and assert error message appears', () => {
		cy.get('#user-name').should('be.visible').type('standard_user');
		cy.get('#password').should('be.visible').type('wrong_password');
		cy.get('[data-test="login-button"]').click();

		cy.get('[data-test="error"]').should('be.visible')
			.and('contain.text', 'Username and password do not match any user in this service');
	});

	it('Login Test 3: Leave both fields empty and click login to show validation message', () => {
		cy.get('[data-test="login-button"]').click();

		cy.get('[data-test="error"]').should('be.visible')
			.and('contain.text', 'Username is required');
	});
});
