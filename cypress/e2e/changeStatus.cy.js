describe('Модуль Стажировки: Статус стажировки', () => {
  const credentials = {
    login: 'testerEmployer',
    password: 'Password1'
  };

  const loginEmployer = () => {
    cy.visit('/login');
    cy.get('input[autocomplete="username"]').type(credentials.login);
    cy.get('input[autocomplete="current-password"]').type(credentials.password);
    cy.get('button').contains('Войти').click();
    cy.url().should('not.include', '/login');
    cy.get('.header').should('be.visible');
  }

  it('Позитивный: стажировка пройдена', () => {
    loginEmployer()
    cy.visit('/account/responses');

    cy.contains('.button.button__background-color-light-blue.button__size-medium.button__color-white.responses-list-item__button-move', 'Рабочее пространство')
    .click()

    cy.get('.status-open__buttons > :nth-child(1)')
    .click()

    cy.contains('.status-close__text', 'Стажировка пройдена')
    .should('exist')
    });

    it('Негативный: стажировка не пройдена', () => {
    loginEmployer()
    cy.visit('/account/responses');

    cy.contains('.button.button__background-color-light-blue.button__size-medium.button__color-white.responses-list-item__button-move', 'Рабочее пространство')
    .click()

    cy.get('.status-open__buttons > :nth-child(2)')
    .click()

    cy.contains('.status-close__text', 'Стажировка не пройдена')
    .should('exist')
    });
});