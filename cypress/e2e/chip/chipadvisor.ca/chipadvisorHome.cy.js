import { solveCaptcha } from '../../../pages/commands/utils'
import * as chipadvisorHome from '../../../pages/commands/chip/chipadvisor.ca/chipadvisorHomeCommands'

describe.skip('chipadvisor.ca - HomePage', () => {
    let data

    before(() => {
        cy.clearLocalStorage()
        cy.clearCookies()
        cy.exec('del /q "cypress\\downloads\\*.*"', { log: true, failOnNonZeroExit: false })
        cy.exec('rm cypress/downloads/*', { log: true, failOnNonZeroExit: false })
        cy.fixture('testData/chip/chipadvisor.ca/chipadvisorHomeData').then((testData) => {
            data = testData
        })
    })
    beforeEach(() => {
        cy.visitUrl(Cypress.env('chipadvisorCaUrl'))
    })


    it('Verify the validations for Expery Sales Support form', () => {
        
        chipadvisorHome.clickLetUsContactYou()
        chipadvisorHome.verifyErrMsgFullName(data.errMsgname)
        chipadvisorHome.verifyErrMsgPhoneNumber(data.errMsgPhoneNumber)
        chipadvisorHome.verifyErrMsgEmailAddress(data.errMsgEmailAddress)
        chipadvisorHome.verifyErrMsgProfession(data.errMsgProfessional)
        chipadvisorHome.verifyErrMsgPostalCodeExpert(data.errMsgPostalCode)
        
    })   
    
    it('Verify the successfull form submission for Expert Sales Support form', () => {
        
       
        chipadvisorHome.enterFullNameExpert(data.fullName)
        chipadvisorHome.enterPhoneExpert(data.phoneNumber)
        chipadvisorHome.enterEmailAddressExpert(data.email)
        chipadvisorHome.enterProfessionExpert(data.selectCategoryBroker)
        chipadvisorHome.enterPostalCodeExpert(data.postalN0p0A1)
        chipadvisorHome.clickLetUsContactYou()
        chipadvisorHome.verifyThankYouMsgExpert(data.thankyouMsgExpert)
                       
    })  

    it('Verify the validations of Stay Informed form', () => {
        
        chipadvisorHome.clickSubscribe()
        chipadvisorHome.verifyErrMsgEmailStayInformed(data.errMsgEmailAddress)
        chipadvisorHome.verifyErrMsgProfessionStayInformed(data.errMsgProfessional)
        
                       
    })  

    it('Verify the successfull form submission for Stay Informed form', () => {
        
       
        chipadvisorHome.enterEmailAddress(data.email)
        chipadvisorHome.enterProfession(data.selectCategoryWealth)
        chipadvisorHome.clickSubscribe()
        chipadvisorHome.verifyThankYouMsgStayInformed(data.thankYouMsgStay)
                       
    })  
})
