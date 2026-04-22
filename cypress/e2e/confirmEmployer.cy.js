describe('Модуль Стажировки: Работодатель подтверждение', () => {
  const credentials = {
    login: 'testerEmployer',
    password: 'Password1'
  };

  beforeEach(() => {
    cy.visit('/login');
    cy.get('input[autocomplete="username"]').type(credentials.login);
    cy.get('input[autocomplete="current-password"]').type(credentials.password);
    cy.get('button').contains('Войти').click();
    cy.url().should('not.include', '/login');
    cy.get('.header').should('be.visible');
  });

  it('Позитивный: Отклик на стажировку студентом', () => {
    cy.visit('/account/responses');
    cy.get('.responses-list-item__action:nth-child(1)').first().click()

    cy.contains('.button.button__background-color-light-blue.button__size-medium.button__color-white.responses-list-item__button-move', 'Рабочее пространство')
    .should('exist')
  });

  it('Негативный: не отклик на стажировку студентом', () => {
  });
});