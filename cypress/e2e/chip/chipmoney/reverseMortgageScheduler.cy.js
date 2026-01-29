import * as chipmoney from '../../../pages/commands/chip/chipmoney/chipmoneyCommands'

describe('chipmoney - reverse-mortgage-meeting-scheduler/', () => {
    let data

    before(() => {
        cy.clearLocalStorage()
        cy.clearCookies()
        cy.exec('del /q "cypress\\downloads\\*.*"', { log: true, failOnNonZeroExit: false })
        cy.exec('rm cypress/downloads/*', { log: true, failOnNonZeroExit: false })
        cy.fixture('testData/chip/chipmoney/chipmoneyData').then((testData) => {
            data = testData
        })
    })
    beforeEach(() => {
        cy.visitUrl(`${Cypress.env('chipmoneyUrl')}reverse-mortgage-meeting-scheduler/`)
    })
    it('Verify the successful form submission', () => {
        chipmoney.selectDate()
        chipmoney.selectTime()
        chipmoney.clickSubmitStep1()
        chipmoney.enterUsername(data.username)
        chipmoney.enterUseremail(data.useremail)
        chipmoney.enterUserphone(data.userphone)
        chipmoney.clickSchedule()
        chipmoney.verifySuccessMsgScheduler(data.successMsgScheduler)
    })
    it('Verify the validations for blank fields', () => {
        chipmoney.clickSubmitStep1()
        chipmoney.verifyErrMsgDate(data.errMsgDate)
        chipmoney.verifyErrMsgTime(data.errMsgTime)
        chipmoney.selectDate()
        chipmoney.selectTime()
        chipmoney.clickSubmitStep1()
        chipmoney.clickSchedule()
        chipmoney.verifyErrMsgUsername(data.errMsgUsername)
        chipmoney.verifyErrMsgUseremail(data.errMsgUseremail)
        chipmoney.verifyErrMsgUserphone(data.errMsgUserphone)
    })
})
