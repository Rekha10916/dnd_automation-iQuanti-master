export class ReverseMortgagePage {
    constructor () {
        this.elements = {
            tabCalculators: () => cy.xpath("//li/a[contains(text(),'Calculators')]"),
            hiddenUL: () => cy.xpath("//li[contains(@class,'menu-item')]/ul[li[a[contains(text(),'Reverse Mortgage Calculator')]]]"),
            menuItemReverseMortgageCalculator: () => cy.xpath("//ul[contains(@class, 'dropdown-menu')]/li/a[contains(text(),'Reverse Mortgage Calculator')]"),
            buttonCalculate: () => cy.get('#calculate'),
            errorMsgAge1: () => cy.get('#age1 + em.error'),
            errorMsgGender1: () => cy.get('#gender1 + strong.error'),
            errorMsgPostal: () => cy.get('#post_code + em.error'),
            errorMsgHomeType: () => cy.get('#home_type + strong.error'),
            errorMsgEstimatedHomeValue: () => cy.get('#estimated_market_value + em.error'),
            buttonNotificationPopupClose: () => cy.get('#pe_close_btn_optin_1'),
            buttonClosePopup: () => cy.get('div.closebtn.close').eq(1),
            divAge1: () => cy.xpath("//select[@id='age1']/preceding-sibling::div[1]"),
            selectAgeOption: (age) => cy.xpath(`//select[@id='age1']/preceding-sibling::div[1]//span[@data-val='${age}']`),
            selectAge1: () => cy.get('#age1'),
            selectGender1: () => cy.get('#gender1'),
            divGender1: () => cy.xpath("//select[@id='gender1']/preceding-sibling::div[1]"),
            selectGenderOption: (gender) => cy.xpath(`//select[@id='gender1']/preceding-sibling::div[1]//span[@data-val='${gender}']`),
            inputPostal: () => cy.get('#post_code'),
            divHomeType: () => cy.xpath("//select[@id='home_type']/preceding-sibling::div[1]"),
            selectHomeTypeOption: (home) => cy.xpath(`//select[@id='home_type']/preceding-sibling::div[1]//span[@data-val='${home}']`),
            selectHomeType: () => cy.get('#home_type'),
            selectAge2: () => cy.get('#age2'),
            selectGender2: () => cy.get('#gender2'),
            inputCity: () => cy.get('#city2'),
            divCity: () => cy.xpath("//select[@id='city2' and @class='form-control']/preceding-sibling::div[1]"),
            selectCityOption: (city) => cy.xpath(`//select[@id='city2' and @class='form-control']/preceding-sibling::div[1]//span[text()="${city}"]`),
            inputEstimatedHomeValue: () => cy.get('#estimated_market_value'),
            eligibleAmountText: () => cy.get('p#reason'),
            divSalutation: () => cy.xpath("//select[@id='salutation']/preceding-sibling::div[1]"),
            selectSalutationOption: (sal) => cy.xpath(`//select[@id='salutation']/preceding-sibling::div[1]//span[@data-val='${sal}']`),
            inputFirstName: () => cy.get('#first_name'),
            inputLastName: () => cy.get('#last_name'),
            inputTelephone: () => cy.get('#tel_no'),
            inputEmail: () => cy.get('#email_addr'),
            buttonSubmit: () => cy.get('#submit_button'),
            successMsg: () => cy.get('p#reason h1')
        }
    }
}

export const reverseMortgage = new ReverseMortgagePage()
