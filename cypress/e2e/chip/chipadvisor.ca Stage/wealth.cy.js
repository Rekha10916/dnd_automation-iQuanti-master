import { solveCaptcha } from '../../../pages/commands/utils'
import * as wealth from '../../../pages/commands/chip/chipadvisor.ca/wealthCommands'

describe('chipadvisor.ca - Wealth', () => {
    let data

    before(() => {
        cy.clearLocalStorage()
        cy.clearCookies()
        cy.exec('del /q "cypress\\downloads\\*.*"', { log: true, failOnNonZeroExit: false })
        cy.exec('rm cypress/downloads/*', { log: true, failOnNonZeroExit: false })
        cy.fixture('testData/chip/chipadvisor.ca/wealthData').then((testData) => {
            data = testData
        })
    })
    beforeEach(() => {
        cy.visitUrl(
             Cypress.env('ChipadvisorCaStageUrl'),
             Cypress.env('ChipadvisorAuthLogin'),
             Cypress.env('Chipadvisorpassword')
            )
    })

    it('Verify the validation for all blank fields and Submit', () => {
        wealth.clickMenuItemWealth()
        wealth.clickGetInTouchButton()
        wealth.verifyErrorMsgName(data.errMsgName)
        wealth.verifyErrorMsgEmail(data.errMsgEmail)
        wealth.verifyErrorMsgPostal(data.errMsgPostal)
    })
    it('Verify the validation for unresolved captcha', () => {
        wealth.clickMenuItemWealth()
        wealth.enterName(data.name)
        wealth.enterEmail(data.email)
        wealth.enterPostal(data.postal)
        wealth.enterPhone(data.phone)
        wealth.clickGetInTouchButton()
        wealth.verifyErrorMsgCaptcha(data.errMsgCaptcha)
    })
    it('Verify the successful form submit with phone number', () => {
        wealth.clickMenuItemWealth()
        wealth.enterName(data.name)
        wealth.enterEmail(data.email)
        wealth.enterPostal(data.postal)
        wealth.enterPhone(data.phone)
        solveCaptcha('div.g-recaptcha')
        wealth.clickGetInTouchButton()
        wealth.verifySuccessMsg(data.successMsg)
        wealth.clickClose()
    })
    it('Verify the successful form submit without phone number', () => {
        wealth.clickMenuItemWealth()
        wealth.enterName(data.name)
        wealth.enterEmail(data.email)
        wealth.enterPostal(data.postal)
        solveCaptcha('div.g-recaptcha')
        wealth.clickGetInTouchButton()
        wealth.verifySuccessMsg(data.successMsg)
        wealth.clickClose()
    })
})
