import * as reverse from '../../../pages/commands/chip/chip.ca/reverseMortgageCommands'

describe('chip.ca (French) - calculatrice-dhypotheque-inversee', () => {
    let data

    before(() => {
        cy.clearLocalStorage()
        cy.clearCookies()
        cy.exec('del /q "cypress\\downloads\\*.*"', { log: true, failOnNonZeroExit: false })
        cy.exec('rm cypress/downloads/*', { log: true, failOnNonZeroExit: false })
        cy.fixture('testData/chip/chip.ca.french/reverseMortgageData').then((testData) => {
            data = testData
        })
    })

    it('Verify the validation for all blank fields and Submit', () => {
        cy.visitUrl(`${Cypress.env('chipCaFrenchUrl')}calculatrice-dhypotheque-inversee-canada/`)
        reverse.clickCalculate()
        reverse.verifyErrMsgAge1(data.errMsgAge1)
        reverse.verifyErrMsgGender1(data.errMsgGender1)
        reverse.verifyErrMsgPostal(data.errMsgPostal)
        reverse.verifyErrMsgHomeType(data.errMsgHomeType)
        reverse.verifyErrMsgEstimatedHomeValue(data.errMsgEstimatedHomeValue)
    })

    it('Verify the validation for invalid postal code', () => {
        cy.visitUrl(`${Cypress.env('chipCaFrenchUrl')}calculatrice-dhypotheque-inversee-canada/`)
        reverse.selectAge1(data.age55)
        reverse.selectGender1(data.genderMale)
        reverse.enterPostal(data.postalInvalid)
        reverse.selectHomeType(data.homeTypeLinkHome)
        reverse.enterEstimatedHomeValue(data.homeValue250k)
        reverse.clickCalculate()
        reverse.verifyErrMsgPostal(data.errMsgPostal)
    })

    it('Verify the validation for less than minimum estimated home value', () => {
        cy.visitUrl(`${Cypress.env('chipCaFrenchUrl')}calculatrice-dhypotheque-inversee-canada/`)
        reverse.selectAge1(data.age55)
        reverse.selectGender1(data.genderMale)
        reverse.enterPostal(data.postalA1A1A1)
        reverse.selectHomeType(data.homeTypeLinkHome)
        reverse.selectCity(data.cityStJohns)
        reverse.enterEstimatedHomeValue(data.homeValue200k)
        reverse.clickCalculate()
        reverse.verifyErrMsgEstimatedHomeValue(data.errMsgMinHomeValue)
    })

    it('Verify the successful form submit', () => {
        cy.visitUrl(`${Cypress.env('chipCaFrenchUrl')}calculatrice-dhypotheque-inversee-canada/`)
        reverse.selectAge1(data.age55)
        reverse.selectGender1(data.genderMale)
        reverse.enterPostal(data.postalA1A1A1)
        reverse.selectHomeType(data.homeTypeLinkHome)
        reverse.selectCity(data.cityStJohns)
        reverse.enterEstimatedHomeValue(data.homeValue250k)
        reverse.clickCalculate()
        reverse.verifySuccessfulFormSubmission1()
        reverse.selectSalutation(data.salutation)
        reverse.enterFistName(data.firstName)
        reverse.enterLastName(data.lastName)
        reverse.enterTelephone(data.telephone)
        reverse.enterEmail(data.email)
        reverse.clickSubmit()
        reverse.verifySuccessMsg(data.successMsgFrench)
    })
})
