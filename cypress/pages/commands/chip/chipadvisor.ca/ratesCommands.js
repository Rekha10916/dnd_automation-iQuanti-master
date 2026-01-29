/* eslint-disable @typescript-eslint/explicit-function-return-type */
/* eslint-disable @typescript-eslint/explicit-module-boundary-types */
import { rates } from '../../../page-selectors/chip/chipadvisor.ca/ratesPage'

export const clickMenuItemRates = () => {
    rates.elements.menuItemRates().click({force: true})
}

export const enterProfession = (data) => {
    rates.elements.selectProfession().select(data)
}

export const enterEmailAddress = (data) => {
    rates.elements.inputEmail().type(data)
}
export const clickSubscribe = () => {
    rates.elements.buttonSubscribe().click()
}

export const verifyThankYouMsgStayInformed = (msg) => {
    rates.elements.thankYouMsgStayInformed().should('be.visible').should('contain.text', msg)
}

export const verifyErrMsgEmailStayInformed = (msg) => {
    rates.elements.errMsgEmailStayInformed().should('be.visible').should('contain.text', msg)
}

export const verifyErrMsgProfessionStayInformed = (msg) => {
    rates.elements.errMsgProfessionStayInformed().should('be.visible').should('contain.text', msg)
}