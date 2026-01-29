import { solveCaptcha } from '../../../pages/commands/utils'
import * as wealthAdvisor from '../../../pages/commands/chip/Chipconseiller/wealthAdvisorCommands'

describe('Chipconseiller.ca - WealthAdvisor', () => {
    let data

    before(() => {
        cy.clearLocalStorage()
        cy.clearCookies()
        cy.exec('del /q "cypress\\downloads\\*.*"', { log: true, failOnNonZeroExit: false })
        cy.exec('rm cypress/downloads/*', { log: true, failOnNonZeroExit: false })
        cy.fixture('testData/chip/Chipconseiller/wealthAdvisorData').then((testData) => {
            data = testData
        })
    })
    beforeEach(() => {
        cy.visitUrl(Cypress.env('ChipconseillerCaUrl'))
    })

    
    it('Verify the validations for Expery Sales Support form', () => {
        wealthAdvisor.clickMenuItemWealthAdvisor()
        wealthAdvisor.clickLetUsContactYou()
        wealthAdvisor.verifyErrMsgFullName(data.errMsgname)
        wealthAdvisor.verifyErrMsgPhoneNumber(data.errMsgPhoneNumber)
        wealthAdvisor.verifyErrMsgEmailAddress(data.errMsgEmailAddress)
        wealthAdvisor.verifyErrMsgProfession(data.errMsgProfessional)
        wealthAdvisor.verifyErrMsgPostalCodeExpert(data.errMsgPostalCode)
        
    })   
    
    it('Verify the successfull form submission for Expert Sales Support form', () => {
        
        wealthAdvisor.clickMenuItemWealthAdvisor()
        wealthAdvisor.enterFullNameExpert(data.fullName)
        wealthAdvisor.enterPhoneExpert(data.phoneNumber)
        wealthAdvisor.enterEmailAddressExpert(data.email)
        wealthAdvisor.enterProfessionExpert(data.selectCategoryWealth)
        wealthAdvisor.enterPostalCodeExpert(data.postalN0p0A1)
        wealthAdvisor.clickLetUsContactYou()
        wealthAdvisor.verifyThankYouMsgExpert(data.thankyouMsgExpert)
                       
    })  

    it('Verify the validations of Stay Informed form', () => {
        wealthAdvisor.clickMenuItemWealthAdvisor()
        wealthAdvisor.clickSubscribe()
        wealthAdvisor.verifyErrMsgEmailStayInformed(data.errMsgEmailAddress)
        wealthAdvisor.verifyErrMsgProfessionStayInformed(data.errMsgProfessional)
        
                       
    })  

    it('Verify the successfull form submission for Stay Informed form', () => {
        
        wealthAdvisor.clickMenuItemWealthAdvisor()
        wealthAdvisor.enterEmailAddress(data.email)
        wealthAdvisor.enterProfession(data.selectCategoryWealth)
        wealthAdvisor.clickSubscribe()
        wealthAdvisor.verifyThankYouMsgStayInformed(data.thankYouMsgStay)
                       
    }) 
})
