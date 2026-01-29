import { chipReverseMortgage } from '../../../page-selectors/chip/chip.ca/chipReverseMortgagePage'

export const clickNextStep1 = () => {
    chipReverseMortgage.elements.buttonNextStep1().click({ force: true })
}

export const clickOutside = () => {
    chipReverseMortgage.elements.percStep().click({ force: true })
}

export const verifyErrMsgHomeValue = (msg) => {
    chipReverseMortgage.elements.errMsgHomeValue().should('be.visible').should('contain.text', msg)
}

export const verifyErrMsgHomeType = (msg) => {
    chipReverseMortgage.elements.errMsgHomeType().should('be.visible').should('contain.text', msg)
}

export const enterHomeValue = (data) => {
    cy.wait(1000)
    chipReverseMortgage.elements.inputHomeValue().type(data, { force: true })
    cy.wait(2000)
}

export const selectHomeType = (data) => {
    // chipReverseMortgage.elements.selectHomeType().select(data, { force: true })
    chipReverseMortgage.elements.divHomeType().click({ force: true })
    chipReverseMortgage.elements.selectHomeTypeOption(data).click({ force: true })
}

export const verifyStepSuccess = (perc) => {
    chipReverseMortgage.elements.percStep().should('be.visible').should('have.text', perc)
}

export const verifyErrMsgPostal = (msg) => {
    chipReverseMortgage.elements.errMsgPostal().should('be.visible').should('contain.text', msg)
}

export const verifyErrMsgStreet = (msg) => {
    chipReverseMortgage.elements.errMsgStreet().should('be.visible').should('contain.text', msg)
}

export const verifyErrMsgCity = (msg) => {
    chipReverseMortgage.elements.errMsgCity().should('be.visible').should('contain.text', msg)
}

export const enterPostal = (data) => {
    chipReverseMortgage.elements.inputPostal().type(data, { force: true })
    cy.wait(1000)
    clickOutside()
    cy.wait(2000)
}

export const enterStreet = (data) => {
    chipReverseMortgage.elements.inputStreet().type(data, { force: true })
}

export const selectCity = (data) => {
    // chipReverseMortgage.elements.selectCity().select(data, { force: true })
    chipReverseMortgage.elements.divCity().click({ force: true })
    chipReverseMortgage.elements.selectCityOption(data).click({ force: true })
}

export const enterCity = (data) => {
    chipReverseMortgage.elements.inputCity().type(data, { force: true })
}

export const clickNextStep2 = () => {
    chipReverseMortgage.elements.buttonNextStep2().click({ force: true })
}

export const clickNextStep3 = () => {
    chipReverseMortgage.elements.buttonNextStep3().click({ force: true })
}

export const verifyErrMsgSalutation = (msg) => {
    chipReverseMortgage.elements.errMsgSalutation().should('be.visible').should('contain.text', msg)
}

export const verifyErrMsgAge = (msg) => {
    chipReverseMortgage.elements.errMsgAge().should('be.visible').should('contain.text', msg)
}

export const verifyErrMsgMinAge = (msg) => {
    chipReverseMortgage.elements.errMsgMinAge().should('be.visible').should('contain.text', msg)
}

export const verifyErrMsgFirstName = (msg) => {
    chipReverseMortgage.elements.errMsgFirstName().should('be.visible').should('contain.text', msg)
}

export const verifyErrMsgLastName = (msg) => {
    chipReverseMortgage.elements.errMsgLastName().should('be.visible').should('contain.text', msg)
}

export const selectSalutation = (data) => {
    chipReverseMortgage.elements.divSalutation().click({ force: true })
    chipReverseMortgage.elements.selectSalutationOption(data).click({ force: true })
}

export const enterAge = (data) => {
    chipReverseMortgage.elements.inputAge().type(data, { force: true })
}

export const enterFirstName = (data) => {
    chipReverseMortgage.elements.inputFirstName().type(data, { force: true })
}

export const enterLastName = (data) => {
    chipReverseMortgage.elements.inputLastName().type(data, { force: true })
}

export const clickSubmit = () => {
    chipReverseMortgage.elements.buttonSubmit().click({ force: true })
}

export const verifyErrMsgPhone = (msg) => {
    chipReverseMortgage.elements.errMsgPhone().should('be.visible').should('contain.text', msg)
}

export const verifyErrMsgEmail = (msg) => {
    chipReverseMortgage.elements.errMsgEmail().should('be.visible').should('contain.text', msg)
}

export const enterPhone = (data) => {
    chipReverseMortgage.elements.inputPhone().type(data, { force: true })
}

export const enterEmail = (data) => {
    chipReverseMortgage.elements.inputEmail().type(data, { force: true })
}

export const verifyThankYouPage = () => {
    cy.url().should('contain', 'thank-you')
}

export const verifyMerciPage = () => {
    cy.url().should('contain', 'merci')
}

export const verifyEstimateAmount = () => {
    chipReverseMortgage.elements.estimateAmount().should('be.visible').should('contain.text', '$')
}

export const verifyRatesCaPopup = () => {
    chipReverseMortgage.elements.buttonGetYourFreeQuote().should('be.visible')
}

export const clickGetYourFreeQuote = () => {
    chipReverseMortgage.elements.buttonGetYourFreeQuote().click({ force: true })
}

export const verifyRatesCaPage = () => {
    cy.url().should('contain', 'quotes.rates.ca')
}
