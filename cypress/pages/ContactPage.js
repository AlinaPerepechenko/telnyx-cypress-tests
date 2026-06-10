
class ContactPage {

  form() {
    return cy.get('#mktoForm_1987')
  }

  submitButton() {
    return cy.get('button.mktoButton')
  }

  validationAlert() {
    return cy.get('[role="alert"]')
  }

  reasonField() {
    return cy.get('select#Reason_for_Contact__c')
  }

  firstNameField() {
    return cy.get('input[name="FirstName"], input[placeholder*="First"]')
  }

  lastNameField() {
    return cy.get('input[name="LastName"], input[placeholder*="Last"]')
  }

  emailField() {
    return cy.get('input[name="Email"], input[type="email"]')
  }
}

export default new ContactPage()