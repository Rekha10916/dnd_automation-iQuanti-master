import { solveCaptcha } from '../../../pages/commands/utils'
import * as launchpad from '../../../pages/commands/chip/Chipconseiller/launchpadCommands'

describe('Chipconseiller - Launchpad', () => {
    let data

    before(() => {
        cy.clearLocalStorage()
        cy.clearCookies()
        cy.exec('del /q "cypress\\downloads\\*.*"', { log: true, failOnNonZeroExit: false })
        cy.exec('rm cypress/downloads/*', { log: true, failOnNonZeroExit: false })
        cy.fixture('testData/chip/Chipconseiller/launchpadData').then((testData) => {
            data = testData
        })
    })
    beforeEach(() => {
        cy.visitUrl(Cypress.env('ChipconseillerCaUrl'))
       // cy.visitUrl(
         //      Cypress.env('RebuildChipconseillerCaUrl'),
           //    Cypress.env('RebuildChipadvisorUsername'),
             //  Cypress.env('RebuildChipadvisorPassword')
           // )
    })

    it('Verify the validation for all blank fields and Submit', () => {
        launchpad.clickMenuItemLaunchpad()
        launchpad.clickSubmit()
        launchpad.verifyErrorMsgFirstName(data.errMsgMissingField)
        launchpad.verifyErrorMsgLastName(data.errMsgMissingField)
        launchpad.verifyErrorMsgEmail(data.errMsgMissingField)
        launchpad.verifyErrorMsgPhone(data.errMsgMissingField)
        launchpad.verifyErrorMsgPostal(data.errMsgMissingField)
        launchpad.verifyErrorMsgCompany(data.errMsgMissingField)
        launchpad.verifyErrorMsgWebsite(data.errMsgMissingField)
        launchpad.verifyErrorMsgCaptcha(data.errMsgCaptcha)
    })
    it('Verify the validation for unresolved captcha', () => {
        launchpad.clickMenuItemLaunchpad()
        launchpad.enterFirstName(data.firstName)
        launchpad.enterLastName(data.lastName)
        launchpad.enterEmail(data.email)
        launchpad.enterPhone(data.phone)
        launchpad.enterPostal(data.postal)
        launchpad.enterCompany(data.company)
        launchpad.enterWebiste(data.website)
        launchpad.clickSubmit()
        launchpad.verifyErrorMsgCaptcha(data.errMsgCaptcha)
    })
    it.only('Verify the successful form submit', () => {
        launchpad.clickMenuItemLaunchpad()
        launchpad.enterFirstName(data.firstName)
        launchpad.enterLastName(data.lastName)
        launchpad.enterEmail(data.email)
        launchpad.enterPhone(data.phone)
        launchpad.enterPostal(data.postal)
        launchpad.enterCompany(data.company)
        launchpad.enterWebiste(data.website)
        solveCaptcha('div.g-recaptcha')
        launchpad.clickSubmit()
        //launchpad.verifySuccessMsg(data.successMsg)
        launchpad.verifySuccessUrl(data.successURL)
    })
})
