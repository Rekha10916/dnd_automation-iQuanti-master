/* eslint-disable @typescript-eslint/explicit-function-return-type */
/* eslint-disable @typescript-eslint/explicit-module-boundary-types */
import { chipmoney } from '../../../page-selectors/chip/chipmoney/chipmoneyPage'

export const clickNextStep1 = () => {
    chipmoney.elements.buttonNextStep1().click({ force: true })
    // cy.wait(2000)
}

export const clickOutside = () => {
    chipmoney.elements.percStep().click({ force: true })
}

export const verifyErrMsgHomeValue = (msg) => {
    chipmoney.elements.errMsgHomeValue().should('be.visible').should('contain.text', msg)
}

export const verifyErrMsgHomeType = (msg) => {
    chipmoney.elements.errMsgHomeType().should('be.visible').should('contain.text', msg)
}

export const enterHomeValue = (data) => {
    chipmoney.elements.inputHomeValue().clear({ force: true })
    chipmoney.elements.inputHomeValue().type(data, { force: true })
}

export const selectHomeType = (data) => {
    // cy.wait(2000)
    // chipmoney.elements.selectHomeType().select(data, { force: true })
    chipmoney.elements.divHomeType().invoke('show')
    chipmoney.elements.selectHomeTypeOption(data).click({ force: true })
}

export const verifyStepSuccess = (perc) => {
    chipmoney.elements.percStep().should('be.visible').should('have.text', perc)
}

export const verifyErrMsgPostal = (msg) => {
    chipmoney.elements.errMsgPostal().should('be.visible').should('contain.text', msg)
}

export const verifyErrMsgStreet = (msg) => {
    chipmoney.elements.errMsgStreet().should('be.visible').should('contain.text', msg)
}

export const verifyErrMsgCity = (msg) => {
    chipmoney.elements.errMsgCity().should('be.visible').should('contain.text', msg)
}

export const verifyErrMsgCity2 = (msg) => {
    chipmoney.elements.errMsgCity2().should('be.visible').should('contain.text', msg)
}

export const enterPostal = (data) => {
    chipmoney.elements.inputPostal().type(data, { force: true })
    // cy.wait(1000)
    clickOutside()
    // cy.wait(2000)
}

export const enterStreet = (data) => {
    chipmoney.elements.inputStreet().type(data, { force: true })
    cy.wait(1000)
    clickOutside()
}

export const selectCity = (data) => {
    // chipmoney.elements.divCity().invoke('show')
    // chipmoney.elements.selectCityOption(data).click({ force: true })

    cy.wait(1000)
    cy.get('body').then(($body) => {
        if ($body.find('#city2 + ul li ul.transformSelectDropdown li span').length > 0) {
            chipmoney.elements.divCity().invoke('show')
            chipmoney.elements.selectCityOption(data).click({ force: true })
        }
        else if ($body.find('#city').length > 0) {
            chipmoney.elements.inputCity().type(data, { force: true })
        }
        else { throw new Error('Neither select or input is visible for City') }
    })
}

export const enterProvince = (data) => {
    chipmoney.elements.inputProvince().type(data, { force: true })
}

export const enterCity = (data) => {
    chipmoney.elements.inputCity().type(data, { force: true })
}

export const clickNextStep2 = () => {
    chipmoney.elements.buttonNextStep2().click({ force: true })
    // cy.wait(2000)
}

export const clickNextStep2_1 = () => {
    chipmoney.elements.buttonNextStep21().click({ force: true })
    // cy.wait(2000)
}

export const clickNextStep3 = () => {
    chipmoney.elements.buttonNextStep3().click({ force: true })
    // cy.wait(2000)
}

export const verifyErrMsgSalutation = (msg) => {
    chipmoney.elements.errMsgSalutation().should('be.visible').should('contain.text', msg)
}

export const verifyErrMsgAge = (msg) => {
    chipmoney.elements.errMsgAge().should('be.visible').should('contain.text', msg)
}

export const verifyErrMsgMinAge = (msg) => {
    chipmoney.elements.errMsgMinAge().should('be.visible').should('contain.text', msg)
}

export const verifyErrMsgFirstName = (msg) => {
    chipmoney.elements.errMsgFirstName().should('be.visible').should('contain.text', msg)
}

export const verifyErrMsgLastName = (msg) => {
    chipmoney.elements.errMsgLastName().should('be.visible').should('contain.text', msg)
}

export const selectSalutation = (data) => {
//     chipmoney.elements.divSalutation().click({ force: true })
//     chipmoney.elements.selectSalutationOption(data).click({ force: true })
    chipmoney.elements.divSalutation().invoke('show')
    chipmoney.elements.selectSalutationOption(data).click({ force: true })
}

export const enterAge = (data) => {
    chipmoney.elements.inputAge().clear({ force: true })
    chipmoney.elements.inputAge().type(data, { force: true })
}

export const enterFirstName = (data) => {
    chipmoney.elements.inputFirstName().type(data, { force: true })
}

export const enterLastName = (data) => {
    chipmoney.elements.inputLastName().type(data, { force: true })
}

export const clickSubmit = () => {
    chipmoney.elements.buttonSubmit().click({ force: true })
}

export const verifyErrMsgPhone = (msg) => {
    chipmoney.elements.errMsgPhone().should('be.visible').should('contain.text', msg)
}

export const verifyErrMsgEmail = (msg) => {
    chipmoney.elements.errMsgEmail().should('be.visible').should('contain.text', msg)
}

export const enterPhone = (data) => {
    chipmoney.elements.inputPhone().type(data, { force: true })
}

export const enterEmail = (data) => {
    chipmoney.elements.inputEmail().type(data, { force: true })
}

export const verifyThankYouPage = (msg) => {
    cy.url().should('contain', 'multistep-thank-you')
    // chipmoney.elements.successMsg().should('be.visible').should('contain.text', msg)
}

export const verifyMerciPage = () => {
    cy.url().should('contain', 'merci')
}

export const verifyEstimateAmount = () => {
    chipmoney.elements.estimateAmount().should('be.visible').should('contain.text', '$')
}

export const verifyRatesCaPopup = () => {
    chipmoney.elements.buttonGetYourFreeQuote().should('be.visible')
}

export const clickGetYourFreeQuote = () => {
    chipmoney.elements.buttonGetYourFreeQuote().click({ force: true })
}

export const verifyRatesCaPage = () => {
    cy.url().should('contain', 'quotes.rates.ca')
}

export const verifyErrMsgProvince = (msg) => {
    chipmoney.elements.errMsgProvince().should('be.visible').should('contain.text', msg)
}

export const selectDate = () => {
    chipmoney.elements.datePicker().click({ force: true })
    chipmoney.elements.firstValidDate().click({ force: true })
}

export const selectTime = () => {
    chipmoney.elements.timePicker().click({ force: true })
    chipmoney.elements.firstValidTime().click({ force: true })
}

export const clickSubmitStep1 = () => {
    chipmoney.elements.buttonSubmitStep1().click({ force: true })
}

export const verifyErrMsgTime = (msg) => {
    chipmoney.elements.errMsgTime().should('be.visible').should('contain.text', msg)
}

export const verifyErrMsgDate = (msg) => {
    chipmoney.elements.errMsgDate().should('be.visible').should('contain.text', msg)
}

export const verifyErrMsgUsername = (msg) => {
    chipmoney.elements.errMsgUsername().should('be.visible').should('contain.text', msg)
}

export const verifyErrMsgUseremail = (msg) => {
    chipmoney.elements.errMsgUseremail().should('be.visible').should('contain.text', msg)
}

export const verifyErrMsgUserphone = (msg) => {
    chipmoney.elements.errMsgUserphone().should('be.visible').should('contain.text', msg)
}

export const verifySuccessMsgScheduler = (msg) => {
    chipmoney.elements.successMsgScheduler().should('be.visible').should('contain.text', msg)
}

export const enterUsername = (data) => {
    chipmoney.elements.inputUsername().type(data, { force: true })
}

export const enterUseremail = (data) => {
    chipmoney.elements.inputUseremail().type(data, { force: true })
}

export const enterUserphone = (data) => {
    chipmoney.elements.inputUserphone().type(data, { force: true })
}

export const clickSchedule = () => {
    chipmoney.elements.buttonSchedule().click({ force: true })
}
