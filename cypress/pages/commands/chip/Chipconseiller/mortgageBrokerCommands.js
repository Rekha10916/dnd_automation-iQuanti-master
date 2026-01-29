/* eslint-disable @typescript-eslint/explicit-function-return-type */
/* eslint-disable @typescript-eslint/explicit-module-boundary-types */
import { mortgageBroker } from '../../../page-selectors/chip/Chipconseiller/mortgageBrokerPage'

export const clickMenuItemMortgageBroker = () => {
    mortgageBroker.elements.menuItemMortgageBroker().click({force: true})
}
export const verifyErrMsgFullName = (msg) => {
    mortgageBroker.elements.errMsgFullName().should('be.visible').should('contain.text', msg)
}

export const verifyErrMsgPhoneNumber = (msg) => {
    mortgageBroker.elements.errMsgPhone().should('be.visible').should('contain.text', msg)
}

export const verifyErrMsgEmailAddress = (msg) => {
    mortgageBroker.elements.errMsgEmail().should('be.visible').should('contain.text', msg)
}

export const verifyErrMsgProfession = (msg) => {
    mortgageBroker.elements.errMsgProfession().should('be.visible').should('contain.text', msg)
}


export const verifyErrMsgPostalCodeExpert = (msg) => {
    mortgageBroker.elements.errMsgPostalCode().should('be.visible').should('contain.text', msg)
}


export const enterProfessionExpert = (data) => {
    mortgageBroker.elements.selectProfessionExpert().select(data)
}

export const enterFullNameExpert = (data) => {
    mortgageBroker.elements.inputFullnameExpert().type(data)
}

export const enterPhoneExpert = (data) => {
    mortgageBroker.elements.inputPhoneExpert().type(data, {force: true})
}

export const enterEmailAddressExpert = (data) => {
    mortgageBroker.elements.inputEmailExpert().type(data)
}

export const enterPostalCodeExpert = (data) => {
    mortgageBroker.elements.inputPostalCodeExpert().type(data)
}

export const verifyThankYouMsgExpert = (msg) => {
    mortgageBroker.elements.thankyouMsgExpert().should('be.visible').should('contain.text', msg)
}

export const clickLetUsContactYou = () => {
    mortgageBroker.elements.buttonLetUsContactYou().click()
}

export const enterProfession = (data) => {
    mortgageBroker.elements.selectProfession().select(data)
}

export const enterEmailAddress = (data) => {
    mortgageBroker.elements.inputEmail().type(data)
}

export const clickSubscribe = () => {
    mortgageBroker.elements.buttonSubscribe().click()
}

export const verifyThankYouMsgStayInformed = (msg) => {
    mortgageBroker.elements.thankYouMsgStayInformed().should('be.visible').should('contain.text', msg)
}

export const verifyErrMsgEmailStayInformed = (msg) => {
    mortgageBroker.elements.errMsgEmailStayInformed().should('be.visible').should('contain.text', msg)
}

export const verifyErrMsgProfessionStayInformed = (msg) => {
    mortgageBroker.elements.errMsgProfessionStayInformed().should('be.visible').should('contain.text', msg)
}