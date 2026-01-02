Cypress.Commands.add('login', (email, password) => {
  cy.visit('/login');
  cy.get('input[name="mail"]').type(email);
  cy.get('input[name="pass"]').type(password);
  cy.get('button[type="submit"]').click();
  cy.url().should('include', '/profile');
});