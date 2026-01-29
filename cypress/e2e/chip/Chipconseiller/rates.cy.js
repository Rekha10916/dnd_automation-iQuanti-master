import { solveCaptcha } from '../../../pages/commands/utils'
import * as rates from '../../../pages/commands/chip/Chipconseiller/ratesCommands'

describe('chipadvisor.ca - Rates', () => {
    let data

    before(() => {
        cy.clearLocalStorage()
        cy.clearCookies()
        cy.exec('del /q "cypress\\downloads\\*.*"', { log: true, failOnNonZeroExit: false })
        cy.exec('rm cypress/downloads/*', { log: true, failOnNonZeroExit: false })
        cy.fixture('testData/chip/Chipconseiller/ratesData').then((testData) => {
            data = testData
        })
    })
    beforeEach(() => {
        cy.visitUrl(Cypress.env('ChipconseillerCaUrl'))
    })

    
    it('Verify the validations of Stay Informed form', () => {
        rates.clickMenuItemRates()
        rates.clickSubscribe()
        rates.verifyErrMsgEmailStayInformed(data.errMsgEmailAddress)
        rates.verifyErrMsgProfessionStayInformed(data.errMsgProfessional)
        
                       
    })  

    it('Verify the successfull form submission for Stay Informed form', () => {
        
        rates.clickMenuItemRates()
        rates.enterEmailAddress(data.email)
        rates.enterProfession(data.selectCategoryWealth)
        rates.clickSubscribe()
        rates.verifyThankYouMsgStayInformed(data.thankYouMsgStay)
                       
    }) 
})
