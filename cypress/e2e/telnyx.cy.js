describe('Logo navigation', () => {
  it('should redirect user to homepage', () => {
    cy.visit('https://telnyx.com/contact-us')

    cy.get('img[alt*="Telnyx"]').click()

    cy.url().should('eq', 'https://telnyx.com/')
  })
})

describe('Products menu', () => {
  it('should open mega menu and navigate', () => {
   
    cy.viewport(1440, 900)

    cy.visit('https://telnyx.com')

    cy.get('#onetrust-accept-btn-handler', { timeout: 10000 })
      .should('be.visible')
      .click()

   
    cy.wait(500)

    cy.contains('Products').click()

    cy.wait(1000) 
    
   cy.contains('Explore more', { timeout: 10000 }).should('exist')

    cy.contains('View all products')
      .should('exist')
      .click({ force: true })

    cy.url().should('include', '/products')
  })
})

describe('Careers page', () => {

  it('should open Careers page from footer', () => {

    cy.visit('https://telnyx.com')

    cy.scrollTo('bottom')

    cy.contains('Careers').should('exist')
      .click({ force: true })

    cy.url().should('include', '/careers')

    cy.get('h1').should('be.visible')

  })
})

describe('Contact us form', () => {

  it('should display all required fields', () => {

    cy.viewport(1440, 900)

    cy.visit('https://telnyx.com')

    cy.get('#onetrust-accept-btn-handler', { timeout: 10000 })
      .should('be.visible')
      .click()

   
    cy.wait(500)


    cy.contains('Contact us').should('exist')
      .click({ force: true })

  
    cy.url().should('include', '/contact-us')

    
    cy.get('h1').should('be.visible')

    cy.get('select#Reason_for_Contact__c').should('be.visible')

    // Поля форми — перевіряємо через label або placeholder
    cy.get('input[name="FirstName"], input[placeholder*="First"]')
      .should('be.visible')

    cy.get('input[name="LastName"], input[placeholder*="Last"]')
      .should('be.visible')

    cy.get('input[name="Email"], input[type="email"]')
      .should('be.visible')

    cy.get('select#Phone_Number_Extension__c').should('be.visible')

    cy.get('input[name="Phone_Number_Base__c"], input[placeholder*="Phone"]')
      .should('be.visible')

    cy.get('input[name="Website"], input[placeholder*="website"]')
      .should('be.visible')

    cy.get('input[name="How_did_you_hear_about_Telnyx_Open__c').should('be.visible')

    cy.get('button[type="submit"], input[type="submit"]')
      .should('be.visible')
  })
})

describe('Contact Us validation', () => {

  it('should display validation messages for empty required fields', () => {

    cy.viewport(1440, 900)

    cy.visit('https://telnyx.com')

    cy.get('#onetrust-accept-btn-handler', { timeout: 10000 })
      .should('be.visible')
      .click()

   
    cy.wait(500)


    cy.contains('Contact us').should('exist')
      .click({ force: true })

  
    cy.url().should('include', '/contact-us')
      
    
        cy.get('#mktoForm_1987', { timeout: 15000 }).should('be.visible')

    cy.get('button.mktoButton').should('be.visible').click()


    cy.get('[role="alert"]').should('exist')
  })

})

describe('Social media links', () => {

  it('should displaeyd social media icons', () => {

   cy.viewport(1440, 900)

    cy.visit('https://telnyx.com')

      cy.get('#onetrust-accept-btn-handler', { timeout: 10000 })
      .should('be.visible')
      .click()

   
    cy.wait(3000)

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
  it('should display Business registration form by default', () => {
    cy.viewport(1440, 900)
    cy.visit('https://telnyx.com')

    cy.get('#onetrust-accept-btn-handler', { timeout: 10000 })
      .click()

    cy.wait(500)

  
    cy.get('a[href="/sign-up"]')
      .filter(':visible')
      .first()
      .click()

    cy.url().should('include', 'sign-up')

    cy.contains('h1', 'Create your account').should('be.visible')
    cy.contains('Business').should('be.visible')

    cy.get('#sign-up-email').should('have.attr', 'type', 'email')
    cy.get('#sign-up-first-name').should('have.attr', 'name', 'first_name')
    cy.get('#sign-up-last-name').should('have.attr', 'name', 'last_name')
    cy.get('#sign-up-password').should('have.attr', 'type', 'password')
  })
})


describe('Freemium registration flow', () => {

  it('should switch to Freemium and show correct form', () => {
    cy.viewport(1440, 900)
    cy.visit('https://telnyx.com')

    cy.get('#onetrust-accept-btn-handler', { timeout: 10000 })
      .click()

    cy.wait(500)


    cy.get('a[href="/sign-up"]')
      .filter(':visible')
      .first()
      .click()

    cy.url().should('include', 'sign-up')

    cy.get('button[id*="trigger-business"]')
      .should('have.attr', 'aria-selected', 'true')

    cy.get('button[id*="trigger-freemium"]').click()


    cy.get('#freemium-email', { timeout: 10000 }).should('be.visible')

   
    cy.get('#sign-up-first-name').should('not.be.visible')
    cy.get('#sign-up-last-name').should('not.be.visible')
    cy.get('#sign-up-password').should('not.be.visible')

  
    cy.contains('button', 'Continue').should('be.visible')
  })
})

describe('Freemium registration flow', () => {

  it('should switch to Freemium and show correct form', () => {
    cy.viewport(1440, 900)
    cy.visit('https://telnyx.com')

    cy.get('#onetrust-accept-btn-handler', { timeout: 10000 })
      .click()

    cy.wait(500)


    cy.get('a[href="/sign-up"]')
      .filter(':visible')
      .first()
      .click()

    cy.url().should('include', 'sign-up')

    cy.get('#sign-up-email', { timeout: 15000 }).should('be.visible')

  
    cy.get('button[id*="trigger-freemium"]').click()

    cy.get('#freemium-email', { timeout: 10000 }).should('be.visible')



    cy.contains('button', 'Continue')
      .should('be.visible')
      .and('not.be.disabled')

    cy.get('#freemium-email').type('test@example.com')

    cy.contains('button', 'Continue')
      .should('be.visible')
      .and('not.be.disabled')
  })
})

describe('Login page', () => {
  it('should show password field after clicking Sign in with password', () => {
    cy.viewport(1440, 900)
    cy.visit('https://portal.telnyx.com/#/login/sign-in')

  
    cy.get('input[name="email"]').should('be.visible')
    cy.contains('button', 'Send me sign-in link').should('be.visible')
    cy.get('input[name="password"]').should('not.exist')

    cy.contains('button', 'Sign in with password').click()

   
    cy.get('input[name="password"]').should('be.visible')


    cy.get('input[name="email"]').should('be.visible')


    cy.get('button[type="submit"]').should('be.visible')

 
      cy.contains('button', 'Send me sign-in link').should('not.exist')
  })
})