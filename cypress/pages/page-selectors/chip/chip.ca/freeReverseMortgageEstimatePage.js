export class FreeReverseMortgageEstimatePage {
    constructor () {
        this.elements = {
            buttonNextStep1: () => cy.get('#submit_button_step1'),
            errMsgHomeValue: () => cy.get('#estimated_market_value + em.error'),
            errMsgHomeType: () => cy.get('#home_type + strong.error'),
            inputHomeValue: () => cy.get('#estimated_market_value'),
            selectHomeType: () => cy.get('#home_type'),
            divHomeType: () => cy.xpath("//select[@id='home_type']/preceding-sibling::div[1]"),
            selectHomeTypeOption: (opt) => cy.xpath(`//select[@id='home_type']/preceding-sibling::div[1]//span[@data-val='${opt}']`),
            percStep: () => cy.get('div.percentage span.perc'),
            buttonNextStep2: () => cy.get('#submit_button_step2'),
            errMsgPostal: () => cy.get('#post_code + em.error'),
            errMsgStreet: () => cy.get('#str_address + em.error'),
            errMsgCity: () => cy.get('#city + em.error'),
            inputPostal: () => cy.get('#post_code'),
            inputStreet: () => cy.get('#str_address'),
            inputCity: () => cy.get('#city'),
            selectCity: () => cy.get('#city2'),
            divCity: () => cy.xpath("//select[@id='city2']/preceding-sibling::div[1]"),
            selectCityOption: (opt) => cy.xpath(`//select[@id='city2']/preceding-sibling::div[1]//span[text()="${opt}"]`),
            divSalutation: () => cy.xpath("//select[@id='salutation']/preceding-sibling::div[1]"),
            selectSalutationOption: (opt) => cy.xpath(`//select[@id='salutation']/preceding-sibling::div[1]//span[@data-val='${opt}']`),
            inputAge: () => cy.get('#age'),
            inputFirstName: () => cy.get('#first_name'),
            inputLastName: () => cy.get('#last_name'),
            buttonNextStep3: () => cy.get('#submit_button_step3'),
            errMsgSalutation: () => cy.get('#salutation + strong.error'),
            errMsgAge: () => cy.get('#age + em + em.error'),
            errMsgMinAge: () => cy.get('#newerror'),
            errMsgFirstName: () => cy.get('#first_name + em.error'),
            errMsgLastName: () => cy.get('#last_name + em.error'),
            buttonSubmit: () => cy.get('#submit_button'),
            inputPhone: () => cy.get('#tel_no'),
            inputEmail: () => cy.get('#email_addr'),
            errMsgPhone: () => cy.get('#tel_no + div + em.error'),
            errMsgEmail: () => cy.get('#email_addr + em.error'),
            estimateAmount: () => cy.get('p#reason_thank strong'),
            buttonGetYourFreeQuote: () => cy.get('#ratesca')
        }
    }
}

export const freeReverseMortgageEstimate = new FreeReverseMortgageEstimatePage()
