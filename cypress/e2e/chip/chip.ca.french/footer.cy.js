import * as footer from '../../../pages/commands/chip/chip.ca/footerCommands'

describe('chip.ca (French) - Footer', () => {
    let data

    before(() => {
        cy.clearLocalStorage()
        cy.clearCookies()
        cy.exec('del /q "cypress\\downloads\\*.*"', { log: true, failOnNonZeroExit: false })
        cy.exec('rm cypress/downloads/*', { log: true, failOnNonZeroExit: false })
        cy.fixture('testData/chip/chip.ca.french/footerData').then((testData) => {
            data = testData
        })
    })

    it('Verify the validation for all blank fields and Submit', () => {
        cy.visitUrl(`${Cypress.env('chipCaFrenchUrl')}/`)
        footer.clickSubscribe()
        footer.verifyErrMsgFirstName(data.errMsgFirstName)
        footer.verifyErrMsgLastName(data.errMsgLastName)
        footer.verifyErrMsgEmail(data.errMsgEmail)
    })
    it('Verify the successful submission', () => {
        cy.visitUrl(`${Cypress.env('chipCaFrenchUrl')}/`)
        footer.enterFirstName(data.firstName)
        footer.enterLastName(data.lastName)
        footer.enterEmail(data.email)
        footer.clickSubscribe()
        footer.verifySuccessMsg(data.successMsgFrench)
    })
})
