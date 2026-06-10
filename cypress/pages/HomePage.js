
class HomePage {

  open() {
    cy.visit('/')
  }

  acceptCookies() {
    cy.get('#onetrust-accept-btn-handler', { timeout: 10000 })
      .should('be.visible')
      .click()
  }

  openProducts() {
    cy.contains('Products').click()
  }

  openContactUs() {
    cy.contains('Contact us')
      .should('exist')
      .click({ force: true })
  }

  openSignUp() {
    cy.get('a[href="/sign-up"]')
      .filter(':visible')
      .first()
      .click()
  }

  openCareers() {
    cy.scrollTo('bottom')

    cy.contains('Careers')
      .should('exist')
      .click({ force: true })
  }
}

export default new HomePage()