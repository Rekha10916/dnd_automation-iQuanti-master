export class LineOfCreditPage {
    constructor () {
        this.elements = {
            buttonDownload: () => cy.get('a.helocdownload'),
            buttonSubmit: () => cy.get('#helocsumitbtn'),
            inputEmail: () => cy.get('#helocemail'),
            checkboxPrivacy: () => cy.get('#policymark'),
            successMsg: () => cy.get('div.thank h2')
        }
    }
}

export const lineOfCredit = new LineOfCreditPage()
