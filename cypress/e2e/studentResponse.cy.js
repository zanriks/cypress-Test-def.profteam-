describe('Модуль Стажировки: Студент отклик', () => {
  const credentials = {
    login: 'zanriks',
    password: 'TeODwp1sIi7b'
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
    cy.visit('/internships');
    cy.get('.form-input--text.form-input.search-input__field')
    .type('Авто-тест QA Инженер')

    cy.get('div.search-input__field > .button')
    .click()

    cy.wait(1000)

    cy.get('.internship-item__info-wrapper > .internship-item__footer-wrapper > .vacancy-footer > .vacancy-footer__button-wrapper > .button__background-color-green').first()
    .click()

    cy.contains('.internship-item__info-wrapper > .internship-item__footer-wrapper > .vacancy-footer > .vacancy-footer__button-wrapper > .button', 'Вы уже откликнулись!')
    .should('exist')
  });

  it('Негативный: не отклик на стажировку студентом', () => {
    cy.visit('/internships');
    cy.get('.form-input--text.form-input.search-input__field')
    .type('Авто-тест QA Инженер')

    cy.get('div.search-input__field > .button')
    .click()
  });
});