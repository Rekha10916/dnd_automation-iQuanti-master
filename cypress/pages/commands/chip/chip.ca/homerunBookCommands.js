import { homerunBook } from '../../../page-selectors/chip/chip.ca/homerunBookPage'

export const clickSubmit = () => {
    homerunBook.elements.buttonSubmit().click({ force: true })
}

export const verifyErrMsgEmail = (msg) => {
    homerunBook.elements.errMsgEmail().should('be.visible').should('contain.text', msg)
}

export const enterEmail = (data) => {
    homerunBook.elements.inputEmail().type(data, { force: true })
}

export const verifySuccessMsg = (msg) => {
    homerunBook.elements.successMsg().should('be.visible').should('contain.text', msg)
}

export const clickDownload = () => {
    homerunBook.elements.buttonDownload().click({ force: true })
}

export const verifyDownloadFile = () => {
    cy.verifyDownload('.pdf', { contains: true, timeout: 30000 })
}
