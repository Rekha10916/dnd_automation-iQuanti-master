import { footer } from '../../../page-selectors/chip/chip.ca/footerPage'

export const clickSubscribe = () => {
    footer.elements.buttonSubscribe().click({ force: true })
}

export const verifyErrMsgFirstName = (msg) => {
    footer.elements.errMsgFirstName().should('be.visible').should('contain.text', msg)
}

export const verifyErrMsgLastName = (msg) => {
    footer.elements.errMsgLastName().should('be.visible').should('contain.text', msg)
}

export const verifyErrMsgEmail = (msg) => {
    footer.elements.errMsgEmail().should('be.visible').should('contain.text', msg)
}

export const enterFirstName = (data) => {
    footer.elements.inputFirstName().type(data, { force: true })
}

export const enterLastName = (data) => {
    footer.elements.inputLastName().type(data, { force: true })
}

export const enterEmail = (data) => {
    footer.elements.inputEmail().type(data, { force: true })
}

export const verifySuccessMsg = (msg) => {
    footer.elements.successMsg().should('be.visible').should('contain.text', msg)
}
