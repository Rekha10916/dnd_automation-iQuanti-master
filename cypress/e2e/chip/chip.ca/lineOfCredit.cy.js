import * as loc from '../../../pages/commands/chip/chip.ca/lineOfCreditCommands'

describe('chip.ca - Heloc Home Equity Line of Credit', () => {
    let data

    before(() => {
        cy.clearLocalStorage()
        cy.clearCookies()
        cy.exec('del /q "cypress\\downloads\\*.*"', { log: true, failOnNonZeroExit: false })
        cy.exec('rm cypress/downloads/*', { log: true, failOnNonZeroExit: false })
        cy.fixture('testData/chip/chip.ca/lineOfCreditData').then((testData) => {
            data = testData
        })
    })

    it('Verify the validation for all blank fields and Submit', () => {
        cy.visitUrl(`${Cypress.env('chipCaUrl')}heloc-home-equity-line-of-credit/`)
        loc.clickDownload()
        loc.clickSubmit()
    })
    it('Verify the successful submission', () => {
        cy.visitUrl(`${Cypress.env('chipCaUrl')}heloc-home-equity-line-of-credit/`)
        loc.clickDownload()
        loc.enterEmail(data.email)
        loc.selectCheckboxPrivacy()
        loc.clickSubmit()
        loc.verifySuccessMsg(data.successMsg)
    })
    it('Verify the successful submission without selecting privacy checkbox', () => {
        cy.visitUrl(`${Cypress.env('chipCaUrl')}heloc-home-equity-line-of-credit/`)
        loc.clickDownload()
        loc.enterEmail(data.email)
        loc.clickSubmit()
        loc.verifySuccessMsg(data.successMsg)
    })
})
