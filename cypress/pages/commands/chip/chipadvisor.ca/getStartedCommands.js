/* eslint-disable @typescript-eslint/explicit-function-return-type */
/* eslint-disable @typescript-eslint/explicit-module-boundary-types */
import { getStarted } from '../../../page-selectors/chip/chipadvisor.ca/getStartedPage'

export const clickMenuItemGetStarted = () => {
    getStarted.elements.menuItemGetStarted().click({force: true})
}

export const enterProfession = (data) => {
    getStarted.elements.selectProfession().select(data)
}

export const enterEmailAddress = (data) => {
    getStarted.elements.inputEmail().type(data)
}
export const clickSubscribe = () => {
    getStarted.elements.buttonSubscribe().click()
}

export const verifyThankYouMsgStayInformed = (msg) => {
    getStarted.elements.thankYouMsgStayInformed().should('be.visible').should('contain.text', msg)
}

export const verifyErrMsgEmailStayInformed = (msg) => {
    getStarted.elements.errMsgEmailStayInformed().should('be.visible').should('contain.text', msg)
}

export const verifyErrMsgProfessionStayInformed = (msg) => {
    getStarted.elements.errMsgProfessionStayInformed().should('be.visible').should('contain.text', msg)
}