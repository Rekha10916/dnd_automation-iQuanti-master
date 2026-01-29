import { solveCaptcha } from '../../../pages/commands/utils'
import * as mortgageBroker from '../../../pages/commands/chip/Chipconseiller/mortgageBrokerCommands'

describe('Chipconseiller.ca - mortgageBroker', () => {
    let data

    before(() => {
        cy.clearLocalStorage()
        cy.clearCookies()
        cy.exec('del /q "cypress\\downloads\\*.*"', { log: true, failOnNonZeroExit: false })
        cy.exec('rm cypress/downloads/*', { log: true, failOnNonZeroExit: false })
        cy.fixture('testData/chip/Chipconseiller/mortgageBrokerData').then((testData) => {
            data = testData
        })
    })
    beforeEach(() => {
        cy.visitUrl(Cypress.env('ChipconseillerCaUrl'))
    })

    it('Verify the validations for Expery Sales Support form', () => {
        mortgageBroker.clickMenuItemMortgageBroker()
        mortgageBroker.clickLetUsContactYou()
        mortgageBroker.verifyErrMsgFullName(data.errMsgname)
        mortgageBroker.verifyErrMsgPhoneNumber(data.errMsgPhoneNumber)
        mortgageBroker.verifyErrMsgEmailAddress(data.errMsgEmailAddress)
        mortgageBroker.verifyErrMsgProfession(data.errMsgProfessional)
        mortgageBroker.verifyErrMsgPostalCodeExpert(data.errMsgPostalCode)
        
    })   
    
    it('Verify the successfull form submission for Expert Sales Support form', () => {
        
        mortgageBroker.clickMenuItemMortgageBroker()
        mortgageBroker.enterFullNameExpert(data.fullName)
        mortgageBroker.enterPhoneExpert(data.phoneNumber)
        mortgageBroker.enterEmailAddressExpert(data.email)
        mortgageBroker.enterProfessionExpert(data.selectCategoryBroker)
        mortgageBroker.enterPostalCodeExpert(data.postalN0p0A1)
        mortgageBroker.clickLetUsContactYou()
        mortgageBroker.verifyThankYouMsgExpert(data.thankyouMsgExpert)
                       
    })  

    it('Verify the validations of Stay Informed form', () => {
        mortgageBroker.clickMenuItemMortgageBroker()
        mortgageBroker.clickSubscribe()
        mortgageBroker.verifyErrMsgEmailStayInformed(data.errMsgEmailAddress)
        mortgageBroker.verifyErrMsgProfessionStayInformed(data.errMsgProfessional)
        
                       
    })  

    it('Verify the successfull form submission for Stay Informed form', () => {
        
        mortgageBroker.clickMenuItemMortgageBroker()
        mortgageBroker.enterEmailAddress(data.email)
        mortgageBroker.enterProfession(data.selectCategoryBroker)
        mortgageBroker.clickSubscribe()
        mortgageBroker.verifyThankYouMsgStayInformed(data.thankYouMsgStay)
                       
    }) 

})
