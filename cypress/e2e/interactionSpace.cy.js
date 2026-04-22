describe('Модуль Стажировки: Работодатель подтверждение', () => {
  const credentials = {
    login: 'testerEmployer',
    password: 'Password1'
  };

  const credentials1 = {
    login: 'zanriks',
    password: 'TeODwp1sIi7b'
  };

  const loginEmployer = () => {
    cy.visit('/login');
    cy.get('input[autocomplete="username"]').type(credentials.login);
    cy.get('input[autocomplete="current-password"]').type(credentials.password);
    cy.get('button').contains('Войти').click();
    cy.url().should('not.include', '/login');
    cy.get('.header').should('be.visible');
  }

  const loginStudent = () => {
    cy.visit('/login');
    cy.get('input[autocomplete="username"]').type(credentials1.login);
    cy.get('input[autocomplete="current-password"]').type(credentials1.password);
    cy.get('button').contains('Войти').click();
    cy.url().should('not.include', '/login');
    cy.get('.header').should('be.visible');
  }

  it('Позитивный: Беседа между работодаьелем и студенотомс', () => {
    loginEmployer()
    cy.visit('/account/responses');
    cy.contains('.button.button__background-color-light-blue.button__size-medium.button__color-white.responses-list-item__button-move', 'Рабочее пространство')
    .click()

    cy.get('.form-area')
    .type('Шо ты маленький привет')

    cy.get('.comment-textarea__buttons > :nth-child(2)')
    .click()

    cy.contains('.comment-message__text', 'Шо ты маленький привет')
    .should('exist')

    cy.get('.user-avatar-info__button-logout')
    .click()

    loginStudent()
    cy.visit('/account/responses');

    cy.contains('.responses-list-item__content-company > .button', 'Рабочее пространство')
    .click()

    cy.contains('.comment-message__text', 'Шо ты маленький привет')
    .should('exist')

    cy.get('.form-area')
    .type('Бур мал, да?')

    cy.get('.comment-textarea__buttons > :nth-child(2)')
    .click()

    cy.contains('.comment-message__text', 'Бур мал, да?')
    .should('exist')
  });

  it('Негативный: не отклик на стажировку студентом', () => {
  });
});