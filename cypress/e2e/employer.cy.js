describe('Модуль Стажировки: Работодатель (Финальный тест)', () => {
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

  it('Позитивный: Полный цикл создания стажировки через форму', () => {
    cy.visit('/account/internships');
    cy.url().should('include', '/account/internships');

    // Открываем форму
    cy.get('button').contains('Создать стажировку').click({ force: true });
    
    // Ждем появления модального окна desktop-modal
    cy.get('.desktop-modal', { timeout: 10000 })
      .should('be.visible');
    
    // Работаем внутри модального окна
    cy.get('.desktop-modal').within(() => {
      // Название стажировки
      cy.get('input[placeholder="Кладовщик"]').first().type('Авто-тест QA Инженер', { force: true });
      
      // Тип занятости
      cy.get('.form-select__selected').first().click({ force: true });
      cy.contains('Дистант').click({ force: true });
      
      // Тип оплаты
      cy.get('.form-select__selected').eq(1).click({ force: true });
      cy.contains('Оплачиваемая').click({ force: true });
      
      // Даты
      cy.get('input[type="date"]').eq(0).type('2026-06-01', { force: true });
      cy.get('input[type="date"]').eq(1).type('2026-08-31', { force: true });
      
      // Требования
      cy.get('textarea[placeholder="Ваши требования"]').first().type('Знание Cypress, JavaScript, Git.', { force: true });
      
      // Обязанности
      cy.get('textarea[placeholder="Обязанности сотрудника"]').first().type('Написание автотестов.', { force: true });
      
      // Нажимаем кнопку внутри модального окна
      cy.contains('button', 'Создать стажировку').click({ force: true });
    });
    
    // Проверка успешного создания
    cy.url().should('include', '/account/internships');
    cy.contains('Авто-тест QA Инженер', { timeout: 10000 }).should('be.visible');
  });

  it('Негативный: Попытка создания с пустым названием', () => {
    cy.visit('/account/internships');
    cy.url().should('include', '/account/internships');

    // Открываем форму
    cy.get('button').contains('Создать стажировку').click({ force: true });
    
    // Ждем появления модального окна desktop-modal
    cy.get('.desktop-modal', { timeout: 10000 })
      .should('be.visible');
    
    // Работаем внутри модального окна
    cy.get('.desktop-modal').within(() => {
      // Заполняем все поля, КРОМЕ названия
      
      // Тип занятости
      cy.get('.form-select__selected').first().click({ force: true });
      cy.contains('Дистант').click({ force: true });
      
      // Тип оплаты
      cy.get('.form-select__selected').eq(1).click({ force: true });
      cy.contains('Оплачиваемая').click({ force: true });
      
      // Даты
      cy.get('input[type="date"]').eq(0).type('2026-06-01', { force: true });
      cy.get('input[type="date"]').eq(1).type('2026-08-31', { force: true });
      
      // Требования
      cy.get('textarea[placeholder="Ваши требования"]').first().type('Знание Cypress, JavaScript, Git.', { force: true });
      
      // Обязанности
      cy.get('textarea[placeholder="Обязанности сотрудника"]').first().type('Написание автотестов.', { force: true });
      
      // Пытаемся нажать кнопку
      cy.contains('button', 'Создать стажировку').click({ force: true });
      
      cy.get('.desktop-modal').should('be.visible');
    });
  });
});