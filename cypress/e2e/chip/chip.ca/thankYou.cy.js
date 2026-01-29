import * as thankYou from '../../../pages/commands/chip/chip.ca/thankYouCommands'
import * as reverse from '../../../pages/commands/chip/chip.ca/reverseMortgageCommands'

describe('chip.ca - Thank You', () => {
    let data, revData

    before(() => {
        cy.clearLocalStorage()
        cy.clearCookies()
        cy.exec('del /q "cypress\\downloads\\*.*"', { log: true, failOnNonZeroExit: false })
        cy.exec('rm cypress/downloads/*', { log: true, failOnNonZeroExit: false })
        cy.fixture('testData/chip/chip.ca/thankYouData').then((testData) => {
            data = testData
        })
        cy.fixture('testData/chip/chip.ca/reverseMortgageData').then((testData) => {
            revData = testData
        })
    })

    it('Verify the validation for all blank fields and Submit', () => {
        cy.visitUrl(`${Cypress.env('chipCaUrl')}thank-you/`)
        thankYou.clickSchedule()
        thankYou.verifyErrMsgDate(data.errMsgDate)
        thankYou.verifyErrMsgTime(data.errMsgTime)
    })

    it('Verify the validation for without submitting form', () => {
        cy.visitUrl(`${Cypress.env('chipCaUrl')}thank-you/`)
        thankYou.selectDate()
        thankYou.selectTime()
        thankYou.clickSchedule()
        thankYou.verifyErrMsgNoForm(data.errMsgNoForm)
    })

    it('Verify the successful form submission', () => {
        cy.visitUrl(`${Cypress.env('chipCaUrl')}reverse-mortgage-calculators/`)
        reverse.selectAge1(revData.age55)
        reverse.selectGender1(revData.genderMale)
        reverse.enterPostal(revData.postalA1A1A1)
        reverse.selectHomeType(revData.homeTypeLinkHome)
        reverse.selectCity(revData.cityStJohns)
        reverse.enterEstimatedHomeValue(revData.homeValue250k)
        reverse.clickCalculate()
        reverse.verifySuccessfulFormSubmission1()
        reverse.selectSalutation(revData.salutation)
        reverse.enterFistName(revData.firstName)
        reverse.enterLastName(revData.lastName)
        reverse.enterTelephone(revData.telephone)
        reverse.enterEmail(revData.email)
        reverse.clickSubmit()
        reverse.verifySuccessMsg(revData.successMsg)
        cy.visitUrl(`${Cypress.env('chipCaUrl')}thank-you/`)
        thankYou.selectDate()
        thankYou.selectTime()
        thankYou.clickSchedule()
        thankYou.verifyThankYouMsg(data.thankYouMsg)
    })
})
