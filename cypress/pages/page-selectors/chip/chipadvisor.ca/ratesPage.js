export class RatesPage {
    constructor () {
        this.elements = {
            menuItemRates: () => cy.xpath("//header[@class='header-desktop-responsive']/div/div/div/nav/ul/li/a[contains(text(),'Rates')]"),
            selectProfession: () => cy.get('#industry'),
            inputEmail: () => cy.get('#s-email'),
            buttonSubscribe: () => cy.get('#subscribe-form-btn'),
            thankYouMsgStayInformed: () => cy.xpath("//div[@class = 'success-msg-subscribe-form']/div/h2"),
            errMsgEmailStayInformed: () => cy.get('#email-error'),
            errMsgProfessionStayInformed: () => cy.get('#industry-error')
        }
    }
}

export const rates = new RatesPage()
