import { solveCaptcha } from '../../../pages/commands/utils'
import * as blog from '../../../pages/commands/chip/chipadvisor.ca/blogCommands'

describe('chipadvisor.ca - Blog', () => {
    let data

    before(() => {
        cy.clearLocalStorage()
        cy.clearCookies()
        cy.exec('del /q "cypress\\downloads\\*.*"', { log: true, failOnNonZeroExit: false })
        cy.exec('rm cypress/downloads/*', { log: true, failOnNonZeroExit: false })
        cy.fixture('testData/chip/chipadvisor.ca/blogData').then((testData) => {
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
        blog.clickMenuItemBlog()
        blog.clickSubscribe()
        blog.verifyErrMsgName(data.errMsgName)
        blog.verifyErrMsgEmail(data.errMsgEmail)
        blog.verifyErrMsgCaptcha(data.errMsgCaptcha)
    })

    it('Verify the validation for unsolved captcha', () => {
        blog.clickMenuItemBlog()
        blog.enterName(data.name)
        blog.enterEmail(data.email)
        blog.clickSubscribe()
        blog.verifyErrMsgCaptcha(data.errMsgCaptcha)
    })

    it('Verify the success message', () => {
        blog.clickMenuItemBlog()
        blog.enterName(data.name)
        blog.enterEmail(data.email)
        solveCaptcha('div.g-recaptcha')
        blog.clickSubscribe()
        blog.verifySuccessMsg(data.successMsg)
    })
})
