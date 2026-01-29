import { thankYou } from '../../../page-selectors/chip/chip.ca/thankYouPage'

export const clickSchedule = () => {
    thankYou.elements.buttonSchedule().click({ force: true })
}

export const verifyErrMsgDate = (msg) => {
    thankYou.elements.errMsgDate().should('be.visible').should('contain.text', msg)
}

export const verifyErrMsgTime = (msg) => {
    thankYou.elements.errMsgTime().should('be.visible').should('contain.text', msg)
}

export const verifyErrMsgNoForm = (msg) => {
    thankYou.elements.errMsgNoForm().should('be.visible').should('contain.text', msg)
}

export const selectDate = () => {
    thankYou.elements.datePicker().click({ force: true })
    thankYou.elements.firstValidDate().click({ force: true })
}

export const selectTime = () => {
    thankYou.elements.timePicker().click({ force: true })
    thankYou.elements.firstValidTime().click({ force: true })
}

export const verifyThankYouMsg = (msg) => {
    thankYou.elements.thankYouMsg().should('be.visible').should('contain.text', msg)
}
