export class HomerunBookPage {
    constructor () {
        this.elements = {
            buttonSubmit: () => cy.get('#submit'),
            errMsgEmail: () => cy.get('#email_addr + em.error'),
            inputEmail: () => cy.get('#email_addr'),
            successMsg: () => cy.get('div.thank-you-message div h2'),
            buttonDownload: () => cy.get('a.download-button')
        }
    }
}

export const homerunBook = new HomerunBookPage()
