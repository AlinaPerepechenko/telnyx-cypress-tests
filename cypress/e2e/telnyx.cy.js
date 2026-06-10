
import HomePage from '../pages/HomePage'
import ContactPage from '../pages/ContactPage'
import SignUpPage from '../pages/SignUpPage'
import LoginPage from '../pages/LoginPage'

describe('Logo navigation', () => {

  it('should redirect user to homepage', () => {
    cy.visit('/contact-us')

    cy.get('img[alt*="Telnyx"]').click()

    cy.url().should('eq', `${Cypress.config('baseUrl')}/`)
  })
})

describe('Products menu', () => {

  beforeEach(() => {
    HomePage.open()
    HomePage.acceptCookies()
  })

  it('should open mega menu and navigate', () => {
    HomePage.openProducts()

    cy.contains('Explore more', { timeout: 10000 })
      .should('exist')

    cy.contains('View all products')
      .click({ force: true })

    cy.url().should('include', '/products')
  })
})

describe('Careers page', () => {

  beforeEach(() => {
    HomePage.open()
    HomePage.acceptCookies()
  })

  it('should open Careers page from footer', () => {
    HomePage.openCareers()

    cy.url().should('include', '/careers')

    cy.get('h1').should('be.visible')
  })
})

describe('Contact us form', () => {

  beforeEach(() => {
    HomePage.open()
    HomePage.acceptCookies()
    HomePage.openContactUs()
  })

  it('should display all required fields', () => {

    cy.url().should('include', '/contact-us')

    cy.get('h1').should('be.visible')

    ContactPage.reasonField().should('be.visible')

    ContactPage.firstNameField().should('be.visible')

    ContactPage.lastNameField().should('be.visible')

    ContactPage.emailField().should('be.visible')

    cy.get('select#Phone_Number_Extension__c')
      .should('be.visible')

    cy.get('input[name="Phone_Number_Base__c"], input[placeholder*="Phone"]')
      .should('be.visible')

    cy.get('input[name="Website"], input[placeholder*="website"]')
      .should('be.visible')

    cy.get('button[type="submit"], input[type="submit"]')
      .should('be.visible')
  })
})

describe('Contact Us validation', () => {

  beforeEach(() => {
    HomePage.open()
    HomePage.acceptCookies()
    HomePage.openContactUs()
  })

  it('should display validation messages for empty required fields', () => {

    ContactPage.form().should('be.visible')

    ContactPage.submitButton().click()

    ContactPage.validationAlert()
      .should('exist')
  })
})

describe('Social media links', () => {

  beforeEach(() => {
    HomePage.open()
    HomePage.acceptCookies()
  })

  it('should display social media icons', () => {

    cy.scrollTo('bottom')

    cy.get('a[href*="linkedin.com/company/telnyx"]')
      .should('be.visible')

    cy.get('a[href*="x.com/telnyx"]')
      .should('be.visible')

    cy.get('a[href*="facebook.com"]')
      .should('be.visible')
  })
})

describe('Sign Up page', () => {

  beforeEach(() => {
    HomePage.open()
    HomePage.acceptCookies()
    HomePage.openSignUp()
  })

  it('should display Business registration form by default', () => {

    cy.url().should('include', 'sign-up')

    cy.contains('h1', 'Create your account')
      .should('be.visible')

    SignUpPage.signUpEmail()
      .should('have.attr', 'type', 'email')

    SignUpPage.firstName()
      .should('be.visible')

    SignUpPage.lastName()
      .should('be.visible')

    SignUpPage.password()
      .should('be.visible')
  })
})

describe('Freemium registration flow', () => {

  beforeEach(() => {
    HomePage.open()
    HomePage.acceptCookies()
    HomePage.openSignUp()
  })

  it('should switch to Freemium and show correct form', () => {

    SignUpPage.businessTab()
      .should('have.attr', 'aria-selected', 'true')

    SignUpPage.switchToFreemium()

    SignUpPage.freemiumEmail()
      .should('be.visible')

    SignUpPage.firstName()
      .should('not.be.visible')

    SignUpPage.lastName()
      .should('not.be.visible')

    SignUpPage.password()
      .should('not.be.visible')

    SignUpPage.continueButton()
      .should('be.visible')
  })

  it('should allow entering email in Freemium form', () => {

    SignUpPage.switchToFreemium()

    cy.fixture('testUser').then((user) => {

      SignUpPage.freemiumEmail()
        .type(user.email)

      SignUpPage.continueButton()
        .should('be.visible')
        .and('not.be.disabled')
    })
  })
})

describe('Login page', () => {

  it('should show password field after clicking Sign in with password', () => {

    LoginPage.open()

    LoginPage.emailField()
      .should('be.visible')

    LoginPage.passwordField()
      .should('not.exist')

    LoginPage.signInWithPassword()

    LoginPage.passwordField()
      .should('be.visible')

    LoginPage.submitButton()
      .should('be.visible')
  })
})
