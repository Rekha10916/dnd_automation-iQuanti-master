export class MortgageBrokerPage {
    constructor () {
        this.elements = {
            menuItemMortgageBroker: () => cy.xpath("//header[@class='header-desktop-responsive']/div/div/div/nav/ul/li/ul/li/a[contains(text(),'Courtiers en prêts hypothécaires')]"),
            errMsgFullName: () => cy.get('#name-error'),
            errMsgPhone: () => cy.get('#phone-error'),
            errMsgEmail: () => cy.get('#email-error'),
            errMsgProfession: () => cy.get('#profession-error'),
            errMsgPostalCode: () => cy.get('#postal-code-error'),
            inputFullnameExpert: () => cy.get('#name'),
            inputPhoneExpert: () => cy.get('#phone'),
            inputEmailExpert: () => cy.get('#email'),
            selectProfessionExpert: () => cy.get('#profession'),
            inputPostalCodeExpert: () => cy.xpath("//form[@id='contactForm']/div[5]/label/following-sibling::input"),
            buttonLetUsContactYou: () => cy.get('#contact-form'),
            thankyouMsgExpert: () => cy.xpath("//div[@class='success-msg-contact-form']/p"),
            selectProfession: () => cy.get('#industry'),
            inputEmail: () => cy.get('#s-email'),
            buttonSubscribe: () => cy.get('#subscribe-form-btn'),
            thankYouMsgStayInformed: () => cy.xpath("//div[@class = 'success-msg-subscribe-form']/div/h2"),
            errMsgEmailStayInformed: () => cy.get('#email-error'),
            errMsgProfessionStayInformed: () => cy.get('#industry-error')
        }
    }
}

export const mortgageBroker = new MortgageBrokerPage()
