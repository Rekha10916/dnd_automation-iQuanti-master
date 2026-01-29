export class BdmPage {
    constructor () {
        this.elements = {
            menuItemBdm: () => cy.xpath("//header[@class='header-desktop-responsive']/div/div/div[2]/ul/li[2]/a/button"),
            buttonSearch: () => cy.get('#search-button'),
            errMsgForBothFields: () => cy.get('#error-message'),
            errMsgPostalCode: () => cy.get('#error-message'),
            inputPostalCode: () => cy.get('#postal-code'),
            selectInputChannel: () => cy.get('#category'),
            msgInvalidPostalCode: () => cy.xpath("//div[@class='bdm-section']/div[4]/div/h5//text()"),
            buttonBookACall: () => cy.xpath("//div[@class='bdm-posts']/div[2]/div/div[3]/button"),
            buttonChat: () => cy.get('#bdm-form'),
            errMsgFullName: () => cy.get('#name-error'),
            errMsgPhone: () => cy.get('#phone-error'),
            errMsgEmail: () => cy.get('#email-error'),
            errMsgProfession: () => cy.get('#profession-error'),
            errMsgPostalCodeBookACall: () => cy.get('#postal-code-error'),
            inputFullname: () => cy.get('#name'),
            inputPhone: () => cy.get('#phone'),
            inputEmail: () => cy.get('#email'),
            selectProfession: () => cy.get('#profession'),
            inputPostalCodeBookACall: () => cy.xpath("//form[@id='bdmForm']/div[6]/label/following-sibling::input"),
            thankyouMsgBookCall: () => cy.xpath("//div[@class='success-msg-bdm-form']/p"),
            inputFullnameExpert: () => cy.get('#name'),
            inputPhoneExpert: () => cy.get('#phone'),
            inputEmailExpert: () => cy.get('#email'),
            selectProfessionExpert: () => cy.get('#profession'),
            inputPostalCodeExpert: () => cy.xpath("//form[@id='contactForm']/div[5]/label/following-sibling::input"),
            buttonLetUsContactYou: () => cy.get('#contact-form'),
            thankyouMsgExpert: () => cy.xpath("//div[@class='success-msg-contact-form']/p")

        }
    }
}

export const bdm = new BdmPage()
