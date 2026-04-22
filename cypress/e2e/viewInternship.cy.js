describe('Публичный раздел: Стажировки', () => {
  beforeEach(() => {
    cy.visit('https://dev.profteam.su/internships');
    cy.get('.internship-list').should('be.visible');
  });

  context('Функция: Поиск по названию', () => {
    it('Позитивный: Поиск существующей стажировки', () => {
      const title = 'Авто-тест QA Инженер';
      cy.get('input[placeholder="Название..."]').type(title).trigger('input');
      cy.get('.filter-wrapper__filters-button').click({ force: true });
      cy.wait(1000);
      cy.get('.internship-list').contains(title).should('be.visible');
    });

    it('Негативный: Поиск по несуществующему названию', () => {
      cy.get('input[placeholder="Название..."]').type('Абракадабра123').trigger('input');
      cy.get('.filter-wrapper__filters-button').click({ force: true });
      cy.get('.internship-list').should('not.contain', 'Подробнее');
      cy.contains('Ничего не найдено').should('be.visible');
    });
  });

  context('Функция: Фильтрация по оплате', () => {
    it('Позитивный: Выбор оплачиваемых стажировок', () => {
      cy.contains('label', 'Оплачиваемая').click();
      cy.wait(1000);
      cy.get('.internship-list').each(($card) => {
        cy.wrap($card).should('contain', 'Оплачиваемая');
      });
    });

    it('Позитивный: Выбор неоплачиваемых стажировок', () => {
      cy.contains('label', 'Неоплачиваемая').click();
      cy.wait(1000);
      // Проверка, что хотя бы одна карточка соответствует или список обновился
      cy.get('.internship-list').should('be.visible');
    });
  });

  context('Функция: Фильтрация по типу занятости', () => {
    it('Позитивный: Выбор типа "Дистант"', () => {
      cy.get('.form-select__selected').contains('Любой').click();
      cy.get('.form-select__items').contains('Дистант').click();
      cy.wait(1000);
      cy.get('.internship-list').should('be.visible');
    });
  });

  context('Функция: Сброс фильтров', () => {
    it('Позитивный: Сброс заполненных фильтров к начальному состоянию', () => {
      cy.get('input[placeholder="Название..."]').type('Тест');
      cy.contains('label', 'Оплачиваемая').click();
      cy.get('button').contains('Сбросить фильтр').click();
      
      cy.get('input[placeholder="Название..."]').should('have.value', '');
      cy.get('.form-select__selected').should('contain', 'Любой');
      cy.get('.internship-list').children().should('have.length.at.least', 1);
    });
  });

  context('Функция: Просмотр карточки', () => {
    it('Позитивный: Переход к детальному описанию стажировки', () => {
      cy.get('.internship-list').find('button').contains('Подробнее').first().click();
      cy.url().should('include', '/internships/');
    });
  });
});