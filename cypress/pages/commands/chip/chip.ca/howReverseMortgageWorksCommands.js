import { howReverseMortgageWorks } from '../../../page-selectors/chip/chip.ca/howReverseMortgageWorksPage'

export const clickNextStep1 = () => {
    howReverseMortgageWorks.elements.buttonNextStep1().click({ force: true })
}

export const clickOutside = () => {
    howReverseMortgageWorks.elements.percStep().click({ force: true })
}

export const verifyErrMsgHomeValue = (msg) => {
    howReverseMortgageWorks.elements.errMsgHomeValue().should('be.visible').should('contain.text', msg)
}

export const verifyErrMsgHomeType = (msg) => {
    howReverseMortgageWorks.elements.errMsgHomeType().should('be.visible').should('contain.text', msg)
}

export const enterHomeValue = (data) => {
    howReverseMortgageWorks.elements.inputHomeValue().type(data, { force: true })
}

export const selectHomeType = (data) => {
    // howReverseMortgageWorks.elements.selectHomeType().select(data, { force: true })
    howReverseMortgageWorks.elements.divHomeType().click({ force: true })
    howReverseMortgageWorks.elements.selectHomeTypeOption(data).click({ force: true })
}

export const verifyStepSuccess = (perc) => {
    howReverseMortgageWorks.elements.percStep().should('be.visible').should('have.text', perc)
}

export const verifyErrMsgPostal = (msg) => {
    howReverseMortgageWorks.elements.errMsgPostal().should('be.visible').should('contain.text', msg)
}

export const verifyErrMsgStreet = (msg) => {
    howReverseMortgageWorks.elements.errMsgStreet().should('be.visible').should('contain.text', msg)
}

export const verifyErrMsgCity = (msg) => {
    howReverseMortgageWorks.elements.errMsgCity().should('be.visible').should('contain.text', msg)
}

export const enterPostal = (data) => {
    howReverseMortgageWorks.elements.inputPostal().type(data, { force: true })
    cy.wait(1000)
    clickOutside()
    cy.wait(2000)
}

export const enterStreet = (data) => {
    howReverseMortgageWorks.elements.inputStreet().type(data, { force: true })
}

export const selectCity = (data) => {
    // howReverseMortgageWorks.elements.selectCity().select(data, { force: true })
    howReverseMortgageWorks.elements.divCity().click({ force: true })
    howReverseMortgageWorks.elements.selectCityOption(data).click({ force: true })
}

export const enterCity = (data) => {
    howReverseMortgageWorks.elements.inputCity().type(data, { force: true })
}

export const clickNextStep2 = () => {
    howReverseMortgageWorks.elements.buttonNextStep2().click({ force: true })
}

export const clickNextStep3 = () => {
    howReverseMortgageWorks.elements.buttonNextStep3().click({ force: true })
}

export const verifyErrMsgSalutation = (msg) => {
    howReverseMortgageWorks.elements.errMsgSalutation().should('be.visible').should('contain.text', msg)
}

export const verifyErrMsgAge = (msg) => {
    howReverseMortgageWorks.elements.errMsgAge().should('be.visible').should('contain.text', msg)
}

export const verifyErrMsgMinAge = (msg) => {
    howReverseMortgageWorks.elements.errMsgMinAge().should('be.visible').should('contain.text', msg)
}

export const verifyErrMsgFirstName = (msg) => {
    howReverseMortgageWorks.elements.errMsgFirstName().should('be.visible').should('contain.text', msg)
}

export const verifyErrMsgLastName = (msg) => {
    howReverseMortgageWorks.elements.errMsgLastName().should('be.visible').should('contain.text', msg)
}

export const selectSalutation = (data) => {
    howReverseMortgageWorks.elements.divSalutation().click({ force: true })
    howReverseMortgageWorks.elements.selectSalutationOption(data).click({ force: true })
}

export const enterAge = (data) => {
    howReverseMortgageWorks.elements.inputAge().type(data, { force: true })
}

export const enterFirstName = (data) => {
    howReverseMortgageWorks.elements.inputFirstName().type(data, { force: true })
}

export const enterLastName = (data) => {
    howReverseMortgageWorks.elements.inputLastName().type(data, { force: true })
}

export const clickSubmit = () => {
    howReverseMortgageWorks.elements.buttonSubmit().click({ force: true })
}

export const verifyErrMsgPhone = (msg) => {
    howReverseMortgageWorks.elements.errMsgPhone().should('be.visible').should('contain.text', msg)
}

export const verifyErrMsgEmail = (msg) => {
    howReverseMortgageWorks.elements.errMsgEmail().should('be.visible').should('contain.text', msg)
}

export const enterPhone = (data) => {
    howReverseMortgageWorks.elements.inputPhone().type(data, { force: true })
}

export const enterEmail = (data) => {
    howReverseMortgageWorks.elements.inputEmail().type(data, { force: true })
}

export const verifyThankYouPage = () => {
    cy.url().should('contain', 'thank-you')
}

export const verifyMerciPage = () => {
    cy.url().should('contain', 'merci')
}

export const verifyEstimateAmount = () => {
    howReverseMortgageWorks.elements.estimateAmount().should('be.visible').should('contain.text', '$')
}

export const verifyRatesCaPopup = () => {
    howReverseMortgageWorks.elements.buttonGetYourFreeQuote().should('be.visible')
}

export const clickGetYourFreeQuote = () => {
    howReverseMortgageWorks.elements.buttonGetYourFreeQuote().click({ force: true })
}

export const verifyRatesCaPage = () => {
    cy.url().should('contain', 'quotes.rates.ca')
}
