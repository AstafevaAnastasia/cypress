describe('Тесты авторизации', () => {
  it('Should open the main page', () => {
    cy.visit('/');
    cy.contains('Books list').should('be.visible');
  });

  it.skip('Should successfully login', () => {
    cy.visit('/');
    cy.contains('Log in').click();
    cy.get('#mail').type('test@test.com');
    cy.get('#pass').type('test');
    cy.contains('Submit').click();
    cy.contains('Добро пожаловать test@test.com').should('be.visible');
  });

  it('Should not login with empty login', () => {
    cy.visit('/');
    cy.contains('Log in').click();
    cy.get('#mail').type(' ');
    cy.get('#pass').type('test');
    cy.contains('Submit').click();

    cy.url().should('include', '/login');

    cy.get('#mail')
      .then(($el) => {
        return $el[0].checkValidity();
      })
      .should('be.false');
  });

  it('Should not login with empty password', () => {
    cy.visit('/');
    cy.contains('Log in').click();
    cy.get('#mail').type('test@test.com');
    cy.get('#pass').type(' ');
    cy.contains('Submit').click();

    cy.url().should('include', '/login');

    cy.get('#pass')
      .then(($el) => {
        return $el[0].checkValidity();
      })
      .should('be.false');
  });
});
describe('Тесты авторизации и книг', () => {
  it('Проверка отображения главной страницы', () => {
    cy.visit('/');
    cy.contains('React App').should('be.visible');
  });

  it('Успешный вход в систему', () => {
    cy.visit('/login');
    cy.get('input[name="mail"]').type('bropet@mail.ru');
    cy.get('input[name="pass"]').type('123');
    cy.get('button[type="submit"]').click();
    cy.url().should('include', '/profile');
  });

  it('Добавление книги', () => {
    cy.login('bropet@mail.ru', '123'); 
    cy.visit('/books');
    cy.get('input[name="title"]').type('Новая книга');
    cy.get('input[name="author"]').type('Автор');
    cy.get('button[type="submit"]').click();
    cy.contains('Новая книга').should('be.visible');
  });

  it('Добавление книги в избранное', () => {
    cy.login('bropet@mail.ru', '123');
    cy.visit('/books');
    cy.get('.add-to-favorites').first().click();
    cy.visit('/favorites');
    cy.contains('Новая книга').should('be.visible');
  });
});