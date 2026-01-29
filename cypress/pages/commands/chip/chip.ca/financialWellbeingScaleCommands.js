import { financialWellbeingScale } from '../../../page-selectors/chip/chip.ca/financialWellbeingScalePage'

export const clickStartQuiz = () => {
    financialWellbeingScale.elements.buttonStartQuiz().click({ force: true })
}

export const verifyURL = (data) => {
    cy.url().should('contain', data)
}

export const clickNextStep1 = () => {
    financialWellbeingScale.elements.buttonNextStep1().click({ force: true })
}

export const clickNextStep2 = () => {
    financialWellbeingScale.elements.buttonNextStep2().click({ force: true })
}

export const clickNextStep3 = () => {
    financialWellbeingScale.elements.buttonNextStep3().click({ force: true })
}

export const clickGetScore = () => {
    financialWellbeingScale.elements.buttonGetScore().click({ force: true })
}

export const verifyErrMsgAge = (msg) => {
    financialWellbeingScale.elements.errMsgAge().should('be.visible').should('contain.text', msg)
}

export const verifyErrMsgQues = (msg, index) => {
    financialWellbeingScale.elements.errMsgQues(index).should('be.visible').should('contain.text', msg)
}

export const verifyErrMsgEmail = (msg) => {
    financialWellbeingScale.elements.errMsgEmail().should('be.visible').should('contain.text', msg)
}

export const selectRadioAgeYes = () => {
    financialWellbeingScale.elements.radioAgeYes().check({ force: true })
}

export const selectOptionForQues = (ques, opt) => {
    financialWellbeingScale.elements.quesOption(ques, opt).check({ force: true })
}

export const enterEmail = (data) => {
    financialWellbeingScale.elements.inputEmail().type(data, { force: true })
}

export const selectEmailCheckbox = () => {
    financialWellbeingScale.elements.emailCheckbox().check({ force: true })
}

export const verifyResult = (data) => {
    financialWellbeingScale.elements.resultText().should('be.visible').should('contain.text', data)
}
