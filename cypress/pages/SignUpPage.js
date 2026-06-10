
class SignUpPage {

  businessTab() {
    return cy.get('button[id*="trigger-business"]')
  }

  freemiumTab() {
    return cy.get('button[id*="trigger-freemium"]')
  }

  signUpEmail() {
    return cy.get('#sign-up-email')
  }

  freemiumEmail() {
    return cy.get('#freemium-email')
  }

  firstName() {
    return cy.get('#sign-up-first-name')
  }

  lastName() {
    return cy.get('#sign-up-last-name')
  }

  password() {
    return cy.get('#sign-up-password')
  }

  continueButton() {
    return cy.contains('button', 'Continue')
  }

  switchToFreemium() {
    this.freemiumTab().click()
  }
}

export default new SignUpPage()