/* eslint-disable @typescript-eslint/explicit-function-return-type */
/* eslint-disable @typescript-eslint/explicit-module-boundary-types */
import { event } from '../../../page-selectors/chip/chipadvisor.ca/eventPage'

export const clickSubmit = () => {
    event.elements.buttonSubmit().click()
}

export const verifyErrMsgEventCode = (msg) => {
    event.elements.errMsgEventCode().should('be.visible').should('contain.text', msg)
}

export const verifyErrMsgFirstName = (msg) => {
    event.elements.errMsgFirstName().should('be.visible').should('contain.text', msg)
}

export const verifyErrMsgLastName = (msg) => {
    event.elements.errMsgLastName().should('be.visible').should('contain.text', msg)
}

export const verifyErrMsgEmail = (msg) => {
    event.elements.errMsgEmail().should('be.visible').should('contain.text', msg)
}



export const verifyErrMsgPostal = (msg) => {
    event.elements.errMsgPostal().should('be.visible').should('contain.text', msg)
}

export const enterEventCode = (data) => {
    event.elements.inputEventCode().type(data)
}

export const enterFirstName = (data) => {
    event.elements.inputFirstName().type(data)
}

export const enterLastName = (data) => {
    event.elements.inputLastName().type(data)
}

export const enterCompany = (data) => {
    event.elements.inputCompany().type(data)
}

export const enterEmail = (data) => {
    event.elements.inputEmail().type(data)
}

export const enterPhone = (data) => {
    event.elements.inputPhone().type(data)
}

export const enterExt = (data) => {
    event.elements.inputExt().type(data)
}

export const enterPostal = (data) => {
    event.elements.inputPostal().type(data)
}

export const verifySuccessMsg = (msg) => {
    event.elements.successMsg().should('be.visible').should('contain.text', msg)
}