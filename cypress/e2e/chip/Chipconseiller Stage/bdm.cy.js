import { solveCaptcha } from '../../../pages/commands/utils'
import * as bdm from '../../../pages/commands/chip/Chipconseiller/bdmCommands'

describe('Chipconseiller - BDM', () => {
    let data

    before(() => {
        cy.clearLocalStorage()
        cy.clearCookies()
        cy.exec('del /q "cypress\\downloads\\*.*"', { log: true, failOnNonZeroExit: false })
        cy.exec('rm cypress/downloads/*', { log: true, failOnNonZeroExit: false })
        cy.fixture('testData/chip/Chipconseiller/bdmData').then((testData) => {
            data = testData
        })
    })
    beforeEach(() => {
       // cy.visitUrl(Cypress.env('ChipconseillerCaUrl'))
        cy.visitUrl(
              Cypress.env('RebuildChipconseillerCaUrl'),
              Cypress.env('RebuildChipadvisorUsername'),
              Cypress.env('RebuildChipadvisorPassword')
            )
    })

    it('Verify the validation for blank postal code and Submit', () => {
        bdm.clickMenuItemBdm()
        bdm.clickSearch()
        bdm.verifyErrMsgPostalCode(data.errMsgPostal)
    })
    it('Verify the successful form submission with postal code A1A1A1', () => {
        bdm.clickMenuItemBdm()
        bdm.enterPostalCode(data.postalA1A1A1)
        bdm.clickSearch()
        bdm.verifySuccessUrl(data.urlA1A)
    })
    it('Verify the successful form submission with postal code M1B1B1', () => {
        bdm.clickMenuItemBdm()
        bdm.enterPostalCode(data.postalM1B1B1)
        bdm.clickSearch()
        bdm.verifySuccessUrl(data.urlM1B)
    })
})
