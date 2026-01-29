import * as homerunBook from '../../../pages/commands/chip/chip.ca/homerunBookCommands'

describe('chip.ca - Chip Homerun Book', () => {
    let data

    before(() => {
        cy.clearLocalStorage()
        cy.clearCookies()
        cy.exec('del /q "cypress\\downloads\\*.*"', { log: true, failOnNonZeroExit: false })
        cy.exec('rm cypress/downloads/*', { log: true, failOnNonZeroExit: false })
        cy.fixture('testData/chip/chip.ca/homerunBookData').then((testData) => {
            data = testData
        })
    })

    it('Verify the validation for all blank fields and Submit', () => {
        cy.visitUrl(`${Cypress.env('chipCaUrl')}chip-homerun-book/`)
        homerunBook.clickSubmit()
        homerunBook.verifyErrMsgEmail(data.errMsgEmail)
    })
    it('Verify the successful submission', () => {
        cy.visitUrl(`${Cypress.env('chipCaUrl')}chip-homerun-book/`)
        homerunBook.enterEmail(data.email)
        homerunBook.clickSubmit()
        homerunBook.verifySuccessMsg(data.successMsg)
    })
    it('Verify the download of Free Chapter pdf file', () => {
        cy.visitUrl(`${Cypress.env('chipCaUrl')}chip-homerun-book/`)
        homerunBook.enterEmail(data.email)
        homerunBook.clickSubmit()
        homerunBook.verifySuccessMsg(data.successMsg)
        homerunBook.clickDownload()
        homerunBook.verifyDownloadFile()
    })
})
