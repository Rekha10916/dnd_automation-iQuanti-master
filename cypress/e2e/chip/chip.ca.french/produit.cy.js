import * as product from '../../../pages/commands/chip/chip.ca/productCommands'

describe('chip.ca (French) - produit', () => {
    let data

    before(() => {
        cy.clearLocalStorage()
        cy.clearCookies()
        cy.exec('del /q "cypress\\downloads\\*.*"', { log: true, failOnNonZeroExit: false })
        cy.exec('rm cypress/downloads/*', { log: true, failOnNonZeroExit: false })
        cy.fixture('testData/chip/chip.ca.french/productData').then((testData) => {
            data = testData
        })
    })

    it('Verify the validation for blank age field', () => {
        cy.visitUrl(`${Cypress.env('chipCaFrenchUrl')}produit/`)
        product.clickFindMyProduct()
        product.clickNextStep1()
        product.verifyErrMsgAge(data.errMsgAge)
    })
    it('Verify the validation for blank home value field', () => {
        cy.visitUrl(`${Cypress.env('chipCaFrenchUrl')}produit/`)
        product.clickFindMyProduct()
        product.selectRadio(data.ageUnder55)
        product.clickNextStep1()
        product.clickNextStep2()
        product.verifyErrMsgHomeValue(data.errMsgAge)
    })
    it('Verify the validation for blank purpose field', () => {
        cy.visitUrl(`${Cypress.env('chipCaFrenchUrl')}produit/`)
        product.clickFindMyProduct()
        product.selectRadio(data.ageUnder55)
        product.clickNextStep1()
        product.selectRadio(data.homeValueAbove300k)
        product.clickNextStep2()
        product.clickNextStep3()
        product.verifyErrMsgPurpose(data.errMsgAge)
    })

    const ages = ['ageUnder55', 'age55to74', 'age75plus']
    const homeValues = ['homeValueLessThan250k', 'homeValue200to300k', 'homeValueAbove300k']
    const purposes = ['purposeSteadyStream', 'purposeLumpSum', 'purposeAccessLumpSum', 'purposeMaximize']

    ages.forEach((age) => {
        homeValues.forEach((homeValue) => {
            purposes.forEach((purpose) => {
                it(`Verify the case when age is ${age}, home value is ${homeValue} and purpose is ${purpose}`, () => {
                    cy.visitUrl(`${Cypress.env('chipCaFrenchUrl')}produit/`)
                    product.clickFindMyProduct()
                    product.selectRadio(data[age])
                    product.clickNextStep1()
                    product.selectRadio(data[homeValue])
                    product.clickNextStep2()
                    product.selectRadio(data[purpose])
                    product.clickNextStep3()
                    if (age === 'ageUnder55' || (homeValue === 'homeValueLessThan250k')) {
                        product.verifyErrorMsg()
                    }
                    else if (purpose === 'purposeSteadyStream') {
                        product.verifyResultProduct(data.prodIncomeAdv)
                    }
                    else if (homeValue === 'homeValueAbove300k' && purpose === 'purposeAccessLumpSum') {
                        product.verifyResultProduct(data.prodChipOpen)
                    }
                    else if (age === 'age55to74' && homeValue === 'homeValueAbove300k' && purpose === 'purposeMaximize') {
                        product.enterPostal(data.postal)
                        product.clickNextStep4()
                        product.verifyResultProduct(data.prodChipMax)
                    }
                    else {
                        product.verifyResultProduct(data.prodReverseMortgage)
                    }
                })
            })
        })
    })
})
