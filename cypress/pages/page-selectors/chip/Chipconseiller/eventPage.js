export class EventPage {
    constructor () {
        this.elements = {
            buttonSubmit: () => cy.get('#submit-btn-event'),
            errMsgEventCode: () => cy.get('#event_code-error'),
            errMsgFirstName: () => cy.get('#name-error'),
            errMsgLastName: () => cy.get('#last_name-error'),
            errMsgEmail: () => cy.get('#email-error'),
            errMsgPostal: () => cy.get('#PostalCode-error'),
            inputEventCode: () => cy.get('#event_code'),
            inputFirstName: () => cy.get('#name'),
            inputLastName: () => cy.get('#last_name'),
            inputCompany: () => cy.get('#company'),
            inputEmail: () => cy.get('#email'),
            inputPhone: () => cy.get("input[name='phone']"),
            inputExt: () => cy.get('#phone_ext'),
            inputPostal: () => cy.get('#PostalCode'),
            successMsg: () => cy.get('div.thank-you')
        }
    }
}

export const event = new EventPage()
