export class ThankYouPage {
    constructor () {
        this.elements = {
            buttonSchedule: () => cy.get('#schedule'),
            errMsgDate: () => cy.get('span.error_message').eq(0),
            errMsgTime: () => cy.get('span.error_message').eq(1),
            datePicker: () => cy.get('#datepicker1'),
            firstValidDate: () => cy.get('a.ui-state-default').first(),
            timePicker: () => cy.get('div.timepicker'),
            firstValidTime: () => cy.get('span.timepicker__time-minute').first(),
            thankYouMsg: () => cy.get('span.thankyou_message'),
            errMsgNoForm: () => cy.get('span.error_message')
        }
    }
}

export const thankYou = new ThankYouPage()
