import { reverseMortgageRates } from '../../../page-selectors/chip/chip.ca/reverseMortgageRatesPage'

export const clickNextStep1 = () => {
    reverseMortgageRates.elements.buttonNextStep1().click({ force: true })
}

export const clickOutside = () => {
    reverseMortgageRates.elements.percStep().click({ force: true })
}

export const verifyErrMsgHomeValue = (msg) => {
    reverseMortgageRates.elements.errMsgHomeValue().should('be.visible').should('contain.text', msg)
}

export const verifyErrMsgHomeType = (msg) => {
    reverseMortgageRates.elements.errMsgHomeType().should('be.visible').should('contain.text', msg)
}

export const enterHomeValue = (data) => {
    reverseMortgageRates.elements.inputHomeValue().type(data, { force: true })
}

export const selectHomeType = (data) => {
    // reverseMortgageRates.elements.selectHomeType().select(data, { force: true })
    reverseMortgageRates.elements.divHomeType().click({ force: true })
    reverseMortgageRates.elements.selectHomeTypeOption(data).click({ force: true })
}

export const verifyStepSuccess = (perc) => {
    reverseMortgageRates.elements.percStep().should('be.visible').should('have.text', perc)
}

export const verifyErrMsgPostal = (msg) => {
    reverseMortgageRates.elements.errMsgPostal().should('be.visible').should('contain.text', msg)
}

export const verifyErrMsgStreet = (msg) => {
    reverseMortgageRates.elements.errMsgStreet().should('be.visible').should('contain.text', msg)
}

export const verifyErrMsgCity = (msg) => {
    reverseMortgageRates.elements.errMsgCity().should('be.visible').should('contain.text', msg)
}

export const enterPostal = (data) => {
    reverseMortgageRates.elements.inputPostal().type(data, { force: true })
    cy.wait(1000)
    clickOutside()
    cy.wait(2000)
}

export const enterStreet = (data) => {
    reverseMortgageRates.elements.inputStreet().type(data, { force: true })
}

export const selectCity = (data) => {
    // reverseMortgageRates.elements.selectCity().select(data, { force: true })
    reverseMortgageRates.elements.divCity().click({ force: true })
    reverseMortgageRates.elements.selectCityOption(data).click({ force: true })
}

export const enterCity = (data) => {
    reverseMortgageRates.elements.inputCity().type(data, { force: true })
}

export const clickNextStep2 = () => {
    reverseMortgageRates.elements.buttonNextStep2().click({ force: true })
}

export const clickNextStep3 = () => {
    reverseMortgageRates.elements.buttonNextStep3().click({ force: true })
}

export const verifyErrMsgSalutation = (msg) => {
    reverseMortgageRates.elements.errMsgSalutation().should('be.visible').should('contain.text', msg)
}

export const verifyErrMsgAge = (msg) => {
    reverseMortgageRates.elements.errMsgAge().should('be.visible').should('contain.text', msg)
}

export const verifyErrMsgMinAge = (msg) => {
    reverseMortgageRates.elements.errMsgMinAge().should('be.visible').should('contain.text', msg)
}

export const verifyErrMsgFirstName = (msg) => {
    reverseMortgageRates.elements.errMsgFirstName().should('be.visible').should('contain.text', msg)
}

export const verifyErrMsgLastName = (msg) => {
    reverseMortgageRates.elements.errMsgLastName().should('be.visible').should('contain.text', msg)
}

export const selectSalutation = (data) => {
    reverseMortgageRates.elements.divSalutation().click({ force: true })
    reverseMortgageRates.elements.selectSalutationOption(data).click({ force: true })
}

export const enterAge = (data) => {
    reverseMortgageRates.elements.inputAge().type(data, { force: true })
}

export const enterFirstName = (data) => {
    reverseMortgageRates.elements.inputFirstName().type(data, { force: true })
}

export const enterLastName = (data) => {
    reverseMortgageRates.elements.inputLastName().type(data, { force: true })
}

export const clickSubmit = () => {
    reverseMortgageRates.elements.buttonSubmit().click({ force: true })
}

export const verifyErrMsgPhone = (msg) => {
    reverseMortgageRates.elements.errMsgPhone().should('be.visible').should('contain.text', msg)
}

export const verifyErrMsgEmail = (msg) => {
    reverseMortgageRates.elements.errMsgEmail().should('be.visible').should('contain.text', msg)
}

export const enterPhone = (data) => {
    reverseMortgageRates.elements.inputPhone().type(data, { force: true })
}

export const enterEmail = (data) => {
    reverseMortgageRates.elements.inputEmail().type(data, { force: true })
}

export const verifyThankYouPage = () => {
    cy.url().should('contain', 'thank-you')
}

export const verifyMerciPage = () => {
    cy.url().should('contain', 'merci')
}

export const verifyEstimateAmount = () => {
    reverseMortgageRates.elements.estimateAmount().should('be.visible').should('contain.text', '$')
}

export const verifyRatesCaPopup = () => {
    reverseMortgageRates.elements.buttonGetYourFreeQuote().should('be.visible')
}

export const clickGetYourFreeQuote = () => {
    reverseMortgageRates.elements.buttonGetYourFreeQuote().click({ force: true })
}

export const verifyRatesCaPage = () => {
    cy.url().should('contain', 'quotes.rates.ca')
}
