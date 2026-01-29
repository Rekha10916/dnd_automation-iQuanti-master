import { solveCaptcha } from '../../../pages/commands/utils'
import * as getStarted from '../../../pages/commands/chip/Chipconseiller/getStartedCommands'

describe('Chipconseiller.ca - GetStarted', () => {
    let data

    before(() => {
        cy.clearLocalStorage()
        cy.clearCookies()
        cy.exec('del /q "cypress\\downloads\\*.*"', { log: true, failOnNonZeroExit: false })
        cy.exec('rm cypress/downloads/*', { log: true, failOnNonZeroExit: false })
        cy.fixture('testData/chip/Chipconseiller/getStartedData').then((testData) => {
            data = testData
        })
    })
    beforeEach(() => {
        cy.visitUrl(Cypress.env('ChipconseillerCaUrl'))
    })

    
    it('Verify the validations of Stay Informed form', () => {
        getStarted.clickMenuItemGetStarted()
        getStarted.clickSubscribe()
        getStarted.verifyErrMsgEmailStayInformed(data.errMsgEmailAddress)
        getStarted.verifyErrMsgProfessionStayInformed(data.errMsgProfessional)
        
                       
    })  

    it('Verify the successfull form submission for Stay Informed form', () => {
        
        getStarted.clickMenuItemGetStarted()
        getStarted.enterEmailAddress(data.email)
        getStarted.enterProfession(data.selectCategoryWealth)
        getStarted.clickSubscribe()
        getStarted.verifyThankYouMsgStayInformed(data.thankYouMsgStay)
                       
    }) 
})
