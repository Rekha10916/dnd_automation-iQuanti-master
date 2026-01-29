import * as event from '../../../pages/commands/chip/chipadvisor.ca/eventCommands'

describe('chipadvisor.ca - Event Form', () => {
    let data

    before(() => {
        cy.clearLocalStorage()
        cy.clearCookies()
        cy.exec('del /q "cypress\\downloads\\*.*"', { log: true, failOnNonZeroExit: false })
        cy.exec('rm cypress/downloads/*', { log: true, failOnNonZeroExit: false })
        cy.fixture('testData/chip/chipadvisor.ca/eventData').then((testData) => {
            data = testData
        })
    })
    beforeEach(() => {
        cy.visitUrl(
                `${Cypress.env('chipadvisorCaUrl')}event-form/`,
                Cypress.env('ChipadvisorAuthLogin'),
                Cypress.env('Chipadvisorpassword')
            )
    })

    it('Verify the validation for blank postal code and Submit', () => {
        event.clickSubmit()
        event.verifyErrMsgEventCode(data.errMsgEventCode)
        event.verifyErrMsgFirstName(data.errMsgFirstName)
        event.verifyErrMsgLastName(data.errMsgLastName)
        event.verifyErrMsgEmail(data.errMsgEmail)
        event.verifyErrMsgPostal(data.errMsgPostal)
    })
    it('Verify the successful submission', () => {
        event.enterEventCode(data.eventCode)
        event.enterFirstName(data.firstName)
        event.enterLastName(data.lastName)
        event.enterCompany(data.company)
        event.enterEmail(data.email)
        event.enterPhone(data.phone)
        event.enterExt(data.ext)
        event.enterPostal(data.postal)
        event.clickSubmit()
        event.verifySuccessMsg(data.successMsg)
    })
    it('Verify the successful submission with required fields only', () => {
        event.enterEventCode(data.eventCode)
        event.enterFirstName(data.firstName)
        event.enterLastName(data.lastName)
        event.enterEmail(data.email)
        event.enterPhone(data.phone)
        event.enterPostal(data.postal)
        event.clickSubmit()
        event.verifySuccessMsg(data.successMsg)
    })
})
