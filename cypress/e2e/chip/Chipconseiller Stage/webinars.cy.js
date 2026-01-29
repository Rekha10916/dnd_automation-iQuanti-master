import { solveCaptcha } from '../../../pages/commands/utils'
import * as webinars from '../../../pages/commands/chip/Chipconseiller/webinarsCommands'

describe('chipadvisor.ca - Webinars', () => {
    let data

    before(() => {
        cy.clearLocalStorage()
        cy.clearCookies()
        cy.exec('del /q "cypress\\downloads\\*.*"', { log: true, failOnNonZeroExit: false })
        cy.exec('rm cypress/downloads/*', { log: true, failOnNonZeroExit: false })
        cy.fixture('testData/chip/Chipconseiller/webinarsData','utf-8').then((testData) => {
            data = testData
        })
    })
    beforeEach(() => {
        //cy.visitUrl(Cypress.env('ChipconseillerCaUrl'))
        cy.visitUrl(
               Cypress.env('RebuildChipconseillerCaUrl'),
               Cypress.env('RebuildChipadvisorUsername'),
               Cypress.env('RebuildChipadvisorPassword')
            )
    })

    it('Verify the validation for all blank fields and Submit', () => {
        webinars.clickMenuItemWebinars()
        webinars.clickSignUp()
        webinars.verifyErrorMsgName(data.errMsgFirstName)
        webinars.verifyErrorMsgEmail(data.errMsgEmail)
        webinars.verifyErrorMsgPostal(data.errMsgPostal)
        webinars.verifyErrorMsgCaptcha(data.errMsgCaptcha)
    })
    it('Verify the validation for unresolved captcha', () => {
        webinars.clickMenuItemWebinars()
        webinars.enterFirstname(data.firstName)
        webinars.enterLastname(data.lastName)
        webinars.enterEmail(data.email)
        webinars.enterPostal(data.postal)
        webinars.clickSignUp()
        webinars.verifyErrorMsgCaptcha(data.errMsgCaptcha)
    })
    it('Verify the successful form submit with last name', () => {
        webinars.clickMenuItemWebinars()
        webinars.enterFirstname(data.firstName)
        webinars.enterLastname(data.lastName)
        webinars.enterEmail(data.email)
        webinars.enterPostal(data.postal)
        solveCaptcha('div.g-recaptcha')
        webinars.clickSignUp()
        webinars.verifySuccessMsg(data.successMsg)
    })
    it('Verify the successful form submit without last name', () => {
        webinars.clickMenuItemWebinars()
        webinars.enterFirstname(data.firstName)
        webinars.enterEmail(data.email)
        webinars.enterPostal(data.postal)
        solveCaptcha('div.g-recaptcha')
        webinars.clickSignUp()
        webinars.verifySuccessMsg(data.successMsg)
    })
})
