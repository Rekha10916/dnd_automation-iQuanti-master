import { canadaRealEstateMarket } from '../../../page-selectors/chip/chip.ca/canadaRealEstateMarketPage'

export const clickNextStep1 = () => {
    canadaRealEstateMarket.elements.buttonNextStep1().click({ force: true })
}

export const clickOutside = () => {
    canadaRealEstateMarket.elements.percStep().click({ force: true })
}

export const verifyErrMsgHomeValue = (msg) => {
    canadaRealEstateMarket.elements.errMsgHomeValue().should('be.visible').should('contain.text', msg)
}

export const verifyErrMsgHomeType = (msg) => {
    canadaRealEstateMarket.elements.errMsgHomeType().should('be.visible').should('contain.text', msg)
}

export const enterHomeValue = (data) => {
    cy.wait(1000)
    canadaRealEstateMarket.elements.inputHomeValue().type(data, { force: true })
    cy.wait(2000)
}

export const selectHomeType = (data) => {
    // canadaRealEstateMarket.elements.selectHomeType().select(data, { force: true })
    canadaRealEstateMarket.elements.divHomeType().click({ force: true })
    canadaRealEstateMarket.elements.selectHomeTypeOption(data).click({ force: true })
}

export const verifyStepSuccess = (perc) => {
    canadaRealEstateMarket.elements.percStep().should('be.visible').should('have.text', perc)
}

export const verifyErrMsgPostal = (msg) => {
    canadaRealEstateMarket.elements.errMsgPostal().should('be.visible').should('contain.text', msg)
}

export const verifyErrMsgStreet = (msg) => {
    canadaRealEstateMarket.elements.errMsgStreet().should('be.visible').should('contain.text', msg)
}

export const verifyErrMsgCity = (msg) => {
    canadaRealEstateMarket.elements.errMsgCity().should('be.visible').should('contain.text', msg)
}

export const enterPostal = (data) => {
    canadaRealEstateMarket.elements.inputPostal().type(data, { force: true })
    cy.wait(1000)
    clickOutside()
    cy.wait(2000)
}

export const enterStreet = (data) => {
    canadaRealEstateMarket.elements.inputStreet().type(data, { force: true })
}

export const selectCity = (data) => {
    // canadaRealEstateMarket.elements.selectCity().select(data, { force: true })
    canadaRealEstateMarket.elements.divCity().click({ force: true })
    canadaRealEstateMarket.elements.selectCityOption(data).click({ force: true })
}

export const enterCity = (data) => {
    canadaRealEstateMarket.elements.inputCity().type(data, { force: true })
}

export const clickNextStep2 = () => {
    canadaRealEstateMarket.elements.buttonNextStep2().click({ force: true })
}

export const clickNextStep3 = () => {
    canadaRealEstateMarket.elements.buttonNextStep3().click({ force: true })
}

export const verifyErrMsgSalutation = (msg) => {
    canadaRealEstateMarket.elements.errMsgSalutation().should('be.visible').should('contain.text', msg)
}

export const verifyErrMsgAge = (msg) => {
    canadaRealEstateMarket.elements.errMsgAge().should('be.visible').should('contain.text', msg)
}

export const verifyErrMsgMinAge = (msg) => {
    canadaRealEstateMarket.elements.errMsgMinAge().should('be.visible').should('contain.text', msg)
}

export const verifyErrMsgFirstName = (msg) => {
    canadaRealEstateMarket.elements.errMsgFirstName().should('be.visible').should('contain.text', msg)
}

export const verifyErrMsgLastName = (msg) => {
    canadaRealEstateMarket.elements.errMsgLastName().should('be.visible').should('contain.text', msg)
}

export const selectSalutation = (data) => {
    canadaRealEstateMarket.elements.divSalutation().click({ force: true })
    canadaRealEstateMarket.elements.selectSalutationOption(data).click({ force: true })
}

export const enterAge = (data) => {
    canadaRealEstateMarket.elements.inputAge().type(data, { force: true })
}

export const enterFirstName = (data) => {
    canadaRealEstateMarket.elements.inputFirstName().type(data, { force: true })
}

export const enterLastName = (data) => {
    canadaRealEstateMarket.elements.inputLastName().type(data, { force: true })
}

export const clickSubmit = () => {
    canadaRealEstateMarket.elements.buttonSubmit().click({ force: true })
}

export const verifyErrMsgPhone = (msg) => {
    canadaRealEstateMarket.elements.errMsgPhone().should('be.visible').should('contain.text', msg)
}

export const verifyErrMsgEmail = (msg) => {
    canadaRealEstateMarket.elements.errMsgEmail().should('be.visible').should('contain.text', msg)
}

export const enterPhone = (data) => {
    canadaRealEstateMarket.elements.inputPhone().type(data, { force: true })
}

export const enterEmail = (data) => {
    canadaRealEstateMarket.elements.inputEmail().type(data, { force: true })
}

export const verifyThankYouPage = () => {
    cy.url().should('contain', 'thank-you')
}

export const verifyEstimateAmount = () => {
    canadaRealEstateMarket.elements.estimateAmount().should('be.visible').should('contain.text', '$')
}

export const verifyRatesCaPopup = () => {
    canadaRealEstateMarket.elements.buttonGetYourFreeQuote().should('be.visible')
}

export const clickGetYourFreeQuote = () => {
    canadaRealEstateMarket.elements.buttonGetYourFreeQuote().click({ force: true })
}

export const verifyRatesCaPage = () => {
    cy.url().should('contain', 'quotes.rates.ca')
}
