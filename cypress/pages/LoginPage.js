
class LoginPage {

  open() {
    cy.visit('https://portal.telnyx.com/#/login/sign-in')
  }

  emailField() {
    return cy.get('input[name="email"]')
  }

  passwordField() {
    return cy.get('input[name="password"]')
  }

  signInWithPassword() {
    cy.contains('button', 'Sign in with password').click()
  }

  submitButton() {
    return cy.get('button[type="submit"]')
  }
}

export default new LoginPage()