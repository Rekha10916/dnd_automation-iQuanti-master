/* eslint-disable @typescript-eslint/explicit-function-return-type */
/* eslint-disable @typescript-eslint/explicit-module-boundary-types */
import { bankProfessionals } from '../../../page-selectors/chip/Chipconseiller/bankProfessionalsPage'

export const clickMenuItemBankProfessionals = () => {
    bankProfessionals.elements.menuItemBankProfessionals().click({force: true})
}
export const verifyErrMsgFullName = (msg) => {
    bankProfessionals.elements.errMsgFullName().should('be.visible').should('contain.text', msg)
}

export const verifyErrMsgPhoneNumber = (msg) => {
    bankProfessionals.elements.errMsgPhone().should('be.visible').should('contain.text', msg)
}

export const verifyErrMsgEmailAddress = (msg) => {
    bankProfessionals.elements.errMsgEmail().should('be.visible').should('contain.text', msg)
}

export const verifyErrMsgProfession = (msg) => {
    bankProfessionals.elements.errMsgProfession().should('be.visible').should('contain.text', msg)
}


export const verifyErrMsgPostalCodeExpert = (msg) => {
    bankProfessionals.elements.errMsgPostalCode().should('be.visible').should('contain.text', msg)
}


export const enterProfessionExpert = (data) => {
    bankProfessionals.elements.selectProfessionExpert().select(data)
}

export const enterFullNameExpert = (data) => {
    bankProfessionals.elements.inputFullnameExpert().type(data)
}

export const enterPhoneExpert = (data) => {
    bankProfessionals.elements.inputPhoneExpert().type(data, {force: true})
}

export const enterEmailAddressExpert = (data) => {
    bankProfessionals.elements.inputEmailExpert().type(data)
}

export const enterPostalCodeExpert = (data) => {
    bankProfessionals.elements.inputPostalCodeExpert().type(data)
}

export const verifyThankYouMsgExpert = (msg) => {
    bankProfessionals.elements.thankyouMsgExpert().should('be.visible').should('contain.text', msg)
}

export const clickLetUsContactYou = () => {
    bankProfessionals.elements.buttonLetUsContactYou().click()
}

export const enterProfession = (data) => {
    bankProfessionals.elements.selectProfession().select(data)
}

export const enterEmailAddress = (data) => {
    bankProfessionals.elements.inputEmail().type(data)
}

export const clickSubscribe = () => {
    bankProfessionals.elements.buttonSubscribe().click()
}

export const verifyThankYouMsgStayInformed = (msg) => {
    bankProfessionals.elements.thankYouMsgStayInformed().should('be.visible').should('contain.text', msg)
}

export const verifyErrMsgEmailStayInformed = (msg) => {
    bankProfessionals.elements.errMsgEmailStayInformed().should('be.visible').should('contain.text', msg)
}

export const verifyErrMsgProfessionStayInformed = (msg) => {
    bankProfessionals.elements.errMsgProfessionStayInformed().should('be.visible').should('contain.text', msg)
}