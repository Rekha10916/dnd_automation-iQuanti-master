/* eslint-disable @typescript-eslint/explicit-function-return-type */
/* eslint-disable @typescript-eslint/explicit-module-boundary-types */
import { chipadvisorHome } from '../../../page-selectors/chip/chipadvisor.ca/chipadvisorHomePage'



export const verifyErrMsgFullName = (msg) => {
    chipadvisorHome.elements.errMsgFullName().should('be.visible').should('contain.text', msg)
}

export const verifyErrMsgPhoneNumber = (msg) => {
    chipadvisorHome.elements.errMsgPhone().should('be.visible').should('contain.text', msg)
}

export const verifyErrMsgEmailAddress = (msg) => {
    chipadvisorHome.elements.errMsgEmail().should('be.visible').should('contain.text', msg)
}

export const verifyErrMsgProfession = (msg) => {
    chipadvisorHome.elements.errMsgProfession().should('be.visible').should('contain.text', msg)
}


export const verifyErrMsgPostalCodeExpert = (msg) => {
    chipadvisorHome.elements.errMsgPostalCode().should('be.visible').should('contain.text', msg)
}


export const enterProfessionExpert = (data) => {
    chipadvisorHome.elements.selectProfessionExpert().select(data)
}

export const enterFullNameExpert = (data) => {
    chipadvisorHome.elements.inputFullnameExpert().type(data)
}

export const enterPhoneExpert = (data) => {
    chipadvisorHome.elements.inputPhoneExpert().type(data, {force: true})
}

export const enterEmailAddressExpert = (data) => {
    chipadvisorHome.elements.inputEmailExpert().type(data)
}

export const enterPostalCodeExpert = (data) => {
    chipadvisorHome.elements.inputPostalCodeExpert().type(data)
}

export const verifyThankYouMsgExpert = (msg) => {
    chipadvisorHome.elements.thankyouMsgExpert().should('be.visible').should('contain.text', msg)
}

export const clickLetUsContactYou = () => {
    chipadvisorHome.elements.buttonLetUsContactYou().click()
}

export const enterProfession = (data) => {
    chipadvisorHome.elements.selectProfession().select(data)
}

export const enterEmailAddress = (data) => {
    chipadvisorHome.elements.inputEmail().type(data)
}

export const clickSubscribe = () => {
    chipadvisorHome.elements.buttonSubscribe().click()
}

export const verifyThankYouMsgStayInformed = (msg) => {
    chipadvisorHome.elements.thankYouMsgStayInformed().should('be.visible').should('contain.text', msg)
}

export const verifyErrMsgEmailStayInformed = (msg) => {
    chipadvisorHome.elements.errMsgEmailStayInformed().should('be.visible').should('contain.text', msg)
}

export const verifyErrMsgProfessionStayInformed = (msg) => {
    chipadvisorHome.elements.errMsgProfessionStayInformed().should('be.visible').should('contain.text', msg)
}