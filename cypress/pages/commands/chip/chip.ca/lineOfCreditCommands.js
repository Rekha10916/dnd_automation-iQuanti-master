import { lineOfCredit } from '../../../page-selectors/chip/chip.ca/lineOfCreditPage'

export const clickDownload = () => {
    lineOfCredit.elements.buttonDownload().click({ force: true })
}

export const clickSubmit = () => {
    lineOfCredit.elements.buttonSubmit().click({ force: true })
}

export const enterEmail = (data) => {
    lineOfCredit.elements.inputEmail().type(data, { force: true })
}

export const selectCheckboxPrivacy = () => {
    lineOfCredit.elements.checkboxPrivacy().check({ force: true })
}

export const verifySuccessMsg = (msg) => {
    lineOfCredit.elements.successMsg().should('be.visible').should('contain.text', msg)
}
