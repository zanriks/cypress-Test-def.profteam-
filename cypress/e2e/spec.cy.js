describe('template spec', () => {
  it('passes', () => {
    cy.visit('https://example.cypress.io')
  });

  it('My first test', function() {
    describe('My First Test', () => {
      it('Does not do much!', () => {
        describe('My First Test', () => {
          it('Does not do much!', () => {
            expect(true).to.equal(false)
          })
        })
      })
    })
    
    
  });
})