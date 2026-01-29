/* eslint-disable @typescript-eslint/explicit-function-return-type */
/* eslint-disable @typescript-eslint/explicit-module-boundary-types */
import { wealthAdvisor } from '../../../page-selectors/chip/chipadvisor.ca/wealthAdvisorPage'

export const clickMenuItemWealthAdvisor = () => {
    wealthAdvisor.elements.menuItemWealthAdvisor().click({force: true})
}
export const verifyErrMsgFullName = (msg) => {
    wealthAdvisor.elements.errMsgFullName().should('be.visible').should('contain.text', msg)
}

export const verifyErrMsgPhoneNumber = (msg) => {
    wealthAdvisor.elements.errMsgPhone().should('be.visible').should('contain.text', msg)
}

export const verifyErrMsgEmailAddress = (msg) => {
    wealthAdvisor.elements.errMsgEmail().should('be.visible').should('contain.text', msg)
}

export const verifyErrMsgProfession = (msg) => {
    wealthAdvisor.elements.errMsgProfession().should('be.visible').should('contain.text', msg)
}


export const verifyErrMsgPostalCodeExpert = (msg) => {
    wealthAdvisor.elements.errMsgPostalCode().should('be.visible').should('contain.text', msg)
}


export const enterProfessionExpert = (data) => {
    wealthAdvisor.elements.selectProfessionExpert().select(data)
}

export const enterFullNameExpert = (data) => {
    wealthAdvisor.elements.inputFullnameExpert().type(data)
}

export const enterPhoneExpert = (data) => {
    wealthAdvisor.elements.inputPhoneExpert().type(data, {force: true})
}

export const enterEmailAddressExpert = (data) => {
    wealthAdvisor.elements.inputEmailExpert().type(data)
}

export const enterPostalCodeExpert = (data) => {
    wealthAdvisor.elements.inputPostalCodeExpert().type(data)
}

export const verifyThankYouMsgExpert = (msg) => {
    wealthAdvisor.elements.thankyouMsgExpert().should('be.visible').should('contain.text', msg)
}

export const clickLetUsContactYou = () => {
    wealthAdvisor.elements.buttonLetUsContactYou().click()
}

export const enterProfession = (data) => {
    wealthAdvisor.elements.selectProfession().select(data)
}

export const enterEmailAddress = (data) => {
    wealthAdvisor.elements.inputEmail().type(data)
}

export const clickSubscribe = () => {
    wealthAdvisor.elements.buttonSubscribe().click()
}

export const verifyThankYouMsgStayInformed = (msg) => {
    wealthAdvisor.elements.thankYouMsgStayInformed().should('be.visible').should('contain.text', msg)
}

export const verifyErrMsgEmailStayInformed = (msg) => {
    wealthAdvisor.elements.errMsgEmailStayInformed().should('be.visible').should('contain.text', msg)
}

export const verifyErrMsgProfessionStayInformed = (msg) => {
    wealthAdvisor.elements.errMsgProfessionStayInformed().should('be.visible').should('contain.text', msg)
}