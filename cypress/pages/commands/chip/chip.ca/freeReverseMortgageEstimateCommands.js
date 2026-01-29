import { freeReverseMortgageEstimate } from '../../../page-selectors/chip/chip.ca/freeReverseMortgageEstimatePage'

export const clickNextStep1 = () => {
    freeReverseMortgageEstimate.elements.buttonNextStep1().click({ force: true })
}

export const clickOutside = () => {
    freeReverseMortgageEstimate.elements.percStep().click({ force: true })
}

export const verifyErrMsgHomeValue = (msg) => {
    freeReverseMortgageEstimate.elements.errMsgHomeValue().should('be.visible').should('contain.text', msg)
}

export const verifyErrMsgHomeType = (msg) => {
    freeReverseMortgageEstimate.elements.errMsgHomeType().should('be.visible').should('contain.text', msg)
}

export const enterHomeValue = (data) => {
    freeReverseMortgageEstimate.elements.inputHomeValue().type(data, { force: true })
}

export const selectHomeType = (data) => {
    // freeReverseMortgageEstimate.elements.selectHomeType().select(data, { force: true })
    freeReverseMortgageEstimate.elements.divHomeType().click({ force: true })
    freeReverseMortgageEstimate.elements.selectHomeTypeOption(data).click({ force: true })
}

export const verifyStepSuccess = (perc) => {
    freeReverseMortgageEstimate.elements.percStep().should('be.visible').should('have.text', perc)
}

export const verifyErrMsgPostal = (msg) => {
    freeReverseMortgageEstimate.elements.errMsgPostal().should('be.visible').should('contain.text', msg)
}

export const verifyErrMsgStreet = (msg) => {
    freeReverseMortgageEstimate.elements.errMsgStreet().should('be.visible').should('contain.text', msg)
}

export const verifyErrMsgCity = (msg) => {
    freeReverseMortgageEstimate.elements.errMsgCity().should('be.visible').should('contain.text', msg)
}

export const enterPostal = (data) => {
    freeReverseMortgageEstimate.elements.inputPostal().type(data, { force: true })
    cy.wait(1000)
    clickOutside()
    cy.wait(2000)
}

export const enterStreet = (data) => {
    freeReverseMortgageEstimate.elements.inputStreet().type(data, { force: true })
}

export const selectCity = (data) => {
    // freeReverseMortgageEstimate.elements.selectCity().select(data, { force: true })
    freeReverseMortgageEstimate.elements.divCity().click({ force: true })
    freeReverseMortgageEstimate.elements.selectCityOption(data).click({ force: true })
}

export const enterCity = (data) => {
    freeReverseMortgageEstimate.elements.inputCity().type(data, { force: true })
}

export const clickNextStep2 = () => {
    freeReverseMortgageEstimate.elements.buttonNextStep2().click({ force: true })
}

export const clickNextStep3 = () => {
    freeReverseMortgageEstimate.elements.buttonNextStep3().click({ force: true })
}

export const verifyErrMsgSalutation = (msg) => {
    freeReverseMortgageEstimate.elements.errMsgSalutation().should('be.visible').should('contain.text', msg)
}

export const verifyErrMsgAge = (msg) => {
    freeReverseMortgageEstimate.elements.errMsgAge().should('be.visible').should('contain.text', msg)
}

export const verifyErrMsgMinAge = (msg) => {
    freeReverseMortgageEstimate.elements.errMsgMinAge().should('be.visible').should('contain.text', msg)
}

export const verifyErrMsgFirstName = (msg) => {
    freeReverseMortgageEstimate.elements.errMsgFirstName().should('be.visible').should('contain.text', msg)
}

export const verifyErrMsgLastName = (msg) => {
    freeReverseMortgageEstimate.elements.errMsgLastName().should('be.visible').should('contain.text', msg)
}

export const selectSalutation = (data) => {
    freeReverseMortgageEstimate.elements.divSalutation().click({ force: true })
    freeReverseMortgageEstimate.elements.selectSalutationOption(data).click({ force: true })
}

export const enterAge = (data) => {
    freeReverseMortgageEstimate.elements.inputAge().type(data, { force: true })
}

export const enterFirstName = (data) => {
    freeReverseMortgageEstimate.elements.inputFirstName().type(data, { force: true })
}

export const enterLastName = (data) => {
    freeReverseMortgageEstimate.elements.inputLastName().type(data, { force: true })
}

export const clickSubmit = () => {
    freeReverseMortgageEstimate.elements.buttonSubmit().click({ force: true })
}

export const verifyErrMsgPhone = (msg) => {
    freeReverseMortgageEstimate.elements.errMsgPhone().should('be.visible').should('contain.text', msg)
}

export const verifyErrMsgEmail = (msg) => {
    freeReverseMortgageEstimate.elements.errMsgEmail().should('be.visible').should('contain.text', msg)
}

export const enterPhone = (data) => {
    freeReverseMortgageEstimate.elements.inputPhone().type(data, { force: true })
}

export const enterEmail = (data) => {
    freeReverseMortgageEstimate.elements.inputEmail().type(data, { force: true })
}

export const verifyThankYouPage = () => {
    cy.url().should('contain', 'thank-you')
}

export const verifyMerciPage = () => {
    cy.url().should('contain', 'merci')
}

export const verifyEstimateAmount = () => {
    freeReverseMortgageEstimate.elements.estimateAmount().should('be.visible').should('contain.text', '$')
}

export const verifyRatesCaPopup = () => {
    freeReverseMortgageEstimate.elements.buttonGetYourFreeQuote().should('be.visible')
}

export const clickGetYourFreeQuote = () => {
    freeReverseMortgageEstimate.elements.buttonGetYourFreeQuote().click({ force: true })
}

export const verifyRatesCaPage = () => {
    cy.url().should('contain', 'quotes.rates.ca')
}
