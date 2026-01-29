export class GetStartedPage {
    constructor () {
        this.elements = {
            menuItemGetStarted: () => cy.xpath("//header[@class='header-desktop-responsive']/div/div/div/nav/ul/li/ul/li/a[contains(text(),'Pour commencer')]"),
            selectProfession: () => cy.get('#industry'),
            inputEmail: () => cy.get('#s-email'),
            buttonSubscribe: () => cy.get('#subscribe-form-btn'),
            thankYouMsgStayInformed: () => cy.xpath("//div[@class = 'success-msg-subscribe-form']/div/h2"),
            errMsgEmailStayInformed: () => cy.get('#email-error'),
            errMsgProfessionStayInformed: () => cy.get('#industry-error')
        }
    }
}

export const getStarted = new GetStartedPage()
