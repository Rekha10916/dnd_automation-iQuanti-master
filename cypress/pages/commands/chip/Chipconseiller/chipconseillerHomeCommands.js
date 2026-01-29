/* eslint-disable @typescript-eslint/explicit-function-return-type */
/* eslint-disable @typescript-eslint/explicit-module-boundary-types */
import { chipconseillerHome } from '../../../page-selectors/chip/Chipconseiller/chipconseillerHomePage'

export const verifyErrMsgFullName = (msg) => {
    chipconseillerHome.elements.errMsgFullName().should('be.visible').should('contain.text', msg)
}

export const verifyErrMsgPhoneNumber = (msg) => {
    chipconseillerHome.elements.errMsgPhone().should('be.visible').should('contain.text', msg)
}

export const verifyErrMsgEmailAddress = (msg) => {
    chipconseillerHome.elements.errMsgEmail().should('be.visible').should('contain.text', msg)
}

export const verifyErrMsgProfession = (msg) => {
    chipconseillerHome.elements.errMsgProfession().should('be.visible').should('contain.text', msg)
}


export const verifyErrMsgPostalCodeExpert = (msg) => {
    chipconseillerHome.elements.errMsgPostalCode().should('be.visible').should('contain.text', msg)
}


export const enterProfessionExpert = (data) => {
    chipconseillerHome.elements.selectProfessionExpert().select(data)
}

export const enterFullNameExpert = (data) => {
    chipconseillerHome.elements.inputFullnameExpert().type(data)
}

export const enterPhoneExpert = (data) => {
    chipconseillerHome.elements.inputPhoneExpert().type(data, {force: true})
}

export const enterEmailAddressExpert = (data) => {
    chipconseillerHome.elements.inputEmailExpert().type(data)
}

export const enterPostalCodeExpert = (data) => {
    chipconseillerHome.elements.inputPostalCodeExpert().type(data)
}

export const verifyThankYouMsgExpert = (msg) => {
    chipconseillerHome.elements.thankyouMsgExpert().should('be.visible').should('contain.text', msg)
}

export const clickLetUsContactYou = () => {
    chipconseillerHome.elements.buttonLetUsContactYou().click()
}

export const enterProfession = (data) => {
    chipconseillerHome.elements.selectProfession().select(data)
}

export const enterEmailAddress = (data) => {
    chipconseillerHome.elements.inputEmail().type(data)
}

export const clickSubscribe = () => {
    chipconseillerHome.elements.buttonSubscribe().click()
}

export const verifyThankYouMsgStayInformed = (msg) => {
    chipconseillerHome.elements.thankYouMsgStayInformed().should('be.visible').should('contain.text', msg)
}

export const verifyErrMsgEmailStayInformed = (msg) => {
    chipconseillerHome.elements.errMsgEmailStayInformed().should('be.visible').should('contain.text', msg)
}

export const verifyErrMsgProfessionStayInformed = (msg) => {
    chipconseillerHome.elements.errMsgProfessionStayInformed().should('be.visible').should('contain.text', msg)
}