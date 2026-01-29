export class FooterPage {
    constructor () {
        this.elements = {
            buttonSubscribe: () => cy.get('#subsubmit'),
            errMsgFirstName: () => cy.get('#sub_fname + em.error'),
            errMsgLastName: () => cy.get('#sub_lname + em.error'),
            errMsgEmail: () => cy.get('#sub_email + em.error'),
            inputFirstName: () => cy.get('#sub_fname'),
            inputLastName: () => cy.get('#sub_lname'),
            inputEmail: () => cy.get('#sub_email'),
            successMsg: () => cy.get('div.thank h2')
        }
    }
}

export const footer = new FooterPage()
