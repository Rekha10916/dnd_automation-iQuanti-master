import { product } from '../../../page-selectors/chip/chip.ca/productPage'

export const clickFindMyProduct = () => {
    product.elements.buttonFindMyProduct().click({ force: true })
}

export const clickNextStep1 = () => {
    product.elements.buttonNextStep1().click({ force: true })
}

export const clickNextStep2 = () => {
    product.elements.buttonNextStep2().click({ force: true })
}

export const clickNextStep3 = () => {
    product.elements.buttonNextStep3().click({ force: true })
}

export const clickNextStep4 = () => {
    product.elements.buttonNextStep4().click({ force: true })
}

export const verifyErrMsgAge = (msg) => {
    product.elements.errMsgAgeStep1().should('be.visible').should('have.text', msg)
}

export const verifyErrMsgHomeValue = (msg) => {
    product.elements.errMsgAgeStep2().should('be.visible').should('have.text', msg)
}

export const verifyErrMsgPurpose = (msg) => {
    product.elements.errMsgAgeStep3().should('be.visible').should('have.text', msg)
}

export const selectRadio = (val) => {
    product.elements.inputRadio(val).check({ force: true })
}

export const verifyAgeUnder55ErrMsg = (msg) => {
    product.elements.finalErrMsg1().should('be.visible').should('have.text', msg)
}

export const verifyhomeValueUnder250kErrMsg = (msg) => {
    product.elements.finalErrMsg2().should('be.visible').should('have.text', msg)
}

export const verifyErrorMsg = () => {
    product.elements.errorSorry().should('exist')
}

export const verifyIncomeAdvantagePlan = () => {
    product.elements.imgIncomeAdvantage().should('be.visible')
}

export const verifyChipReverseMortgagePlan = () => {
    product.elements.imgChipReverseMortgage().should('be.visible')
}

export const verifyChipMaxPlan = () => {
    product.elements.imgChipMax().should('be.visible')
}

export const verifyChipOpenPlan = () => {
    product.elements.imgChipOpen().should('be.visible')
}

export const clickPreferNotToSay = () => {
    product.elements.postalPreferNotToSay().click({ force: true })
}

export const verifyResultProduct = (prod) => {
    product.elements.resultImg().invoke('attr', 'src').should('contain', prod)
}

export const enterPostal = (data) => {
    product.elements.inputPostal1().type(data.split('')[0], { force: true })
    product.elements.inputPostal2().type(data.split('')[1], { force: true })
    product.elements.inputPostal3().type(data.split('')[2], { force: true })
}
