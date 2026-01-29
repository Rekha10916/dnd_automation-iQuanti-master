import { reverseMortgage } from '../../../page-selectors/chip/chip.ca/reverseMortgagePage'

export const clickMenuItemReverseMortgageCalculator = () => {
    // reverseMortgage.elements.tabCalculators().trigger('mouseover')
    reverseMortgage.elements.hiddenUL().invoke('show')
    cy.wait(2000)
    reverseMortgage.elements.menuItemReverseMortgageCalculator().click({ force: true })
}

export const clickCalculate = () => {
    reverseMortgage.elements.buttonCalculate().click({ force: true })
}

export const verifyErrMsgAge1 = (msg) => {
    reverseMortgage.elements.errorMsgAge1().should('be.visible').should('contain.text', msg)
}

export const verifyErrMsgGender1 = (msg) => {
    reverseMortgage.elements.errorMsgGender1().should('be.visible').should('contain.text', msg)
}

export const verifyErrMsgPostal = (msg) => {
    reverseMortgage.elements.errorMsgPostal().should('be.visible').should('contain.text', msg)
}

export const verifyErrMsgHomeType = (msg) => {
    reverseMortgage.elements.errorMsgHomeType().should('be.visible').should('contain.text', msg)
}

export const verifyErrMsgEstimatedHomeValue = (msg) => {
    reverseMortgage.elements.errorMsgEstimatedHomeValue().should('be.visible').should('contain.text', msg)
}

export const clickCloseButtonPopup = () => {
    reverseMortgage.elements.buttonNotificationPopupClose().click()
}

export const closePopup = () => {
    reverseMortgage.elements.buttonClosePopup().click()
}

export const selectAge1 = (data) => {
    // reverseMortgage.elements.selectAge1().select(data, { force: true })
    reverseMortgage.elements.divAge1().click({ force: true })
    reverseMortgage.elements.selectAgeOption(data).click({ force: true })
}

export const selectGender1 = (data) => {
    // reverseMortgage.elements.selectGender1().select(data, { force: true })
    reverseMortgage.elements.divGender1().click({ force: true })
    reverseMortgage.elements.selectGenderOption(data).click({ force: true })
}

export const enterPostal = (data) => {
    reverseMortgage.elements.inputPostal().type(data, { force: true })
}

export const selectHomeType = (data) => {
    // reverseMortgage.elements.selectHomeType().select(data, { force: true })
    reverseMortgage.elements.divHomeType().click({ force: true })
    reverseMortgage.elements.selectHomeTypeOption(data).click({ force: true })
}

export const selectCity = (data) => {
    // reverseMortgage.elements.inputCity().click({ force: true })
    cy.wait(1000)
    // reverseMortgage.elements.inputCity().select(data, { force: true })
    reverseMortgage.elements.divCity().click({ force: true })
    reverseMortgage.elements.selectCityOption(data).click({ force: true })
}

export const enterEstimatedHomeValue = (data) => {
    reverseMortgage.elements.inputEstimatedHomeValue().type(data, { force: true })
}

export const verifySuccessfulFormSubmission1 = () => {
    reverseMortgage.elements.eligibleAmountText().should('be.visible')
}

export const selectSalutation = (data) => {
    reverseMortgage.elements.divSalutation().click({ force: true })
    reverseMortgage.elements.selectSalutationOption(data).click({ force: true })
}

export const enterFistName = (data) => {
    reverseMortgage.elements.inputFirstName().type(data, { force: true })
}

export const enterLastName = (data) => {
    reverseMortgage.elements.inputLastName().type(data, { force: true })
}

export const enterTelephone = (data) => {
    reverseMortgage.elements.inputTelephone().type(data, { force: true })
}

export const enterEmail = (data) => {
    reverseMortgage.elements.inputEmail().type(data, { force: true })
}

export const clickSubmit = () => {
    reverseMortgage.elements.buttonSubmit().click({ force: true })
}

export const verifySuccessMsg = (msg) => {
    reverseMortgage.elements.successMsg().should('be.visible').should('contain.text', msg)
}
