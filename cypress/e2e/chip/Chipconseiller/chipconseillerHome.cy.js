import { solveCaptcha } from '../../../pages/commands/utils'
import * as chipconseillerHome from '../../../pages/commands/chip/Chipconseiller/chipconseillerHomeCommands'

describe('chipconseiller.ca - HomePage', () => {
    let data

    before(() => {
        cy.clearLocalStorage()
        cy.clearCookies()
        cy.exec('del /q "cypress\\downloads\\*.*"', { log: true, failOnNonZeroExit: false })
        cy.exec('rm cypress/downloads/*', { log: true, failOnNonZeroExit: false })
        cy.fixture('testData/chip/Chipconseiller/chipconseillerHomeData').then((testData) => {
            data = testData
        })
    })
    beforeEach(() => {
        cy.visitUrl(Cypress.env('ChipconseillerCaUrl'))
    })


    it('Verify the validations for Expery Sales Support form', () => {
        
        chipconseillerHome.clickLetUsContactYou()
        chipconseillerHome.verifyErrMsgFullName(data.errMsgname)
        chipconseillerHome.verifyErrMsgPhoneNumber(data.errMsgPhoneNumber)
        chipconseillerHome.verifyErrMsgEmailAddress(data.errMsgEmailAddress)
        chipconseillerHome.verifyErrMsgProfession(data.errMsgProfessional)
        chipconseillerHome.verifyErrMsgPostalCodeExpert(data.errMsgPostalCode)
        
    })   
    
    it('Verify the successfull form submission for Expert Sales Support form', () => {
        
       
        chipconseillerHome.enterFullNameExpert(data.fullName)
        chipconseillerHome.enterPhoneExpert(data.phoneNumber)
        chipconseillerHome.enterEmailAddressExpert(data.email)
        chipconseillerHome.enterProfessionExpert(data.selectCategoryBroker)
        chipconseillerHome.enterPostalCodeExpert(data.postalN0p0A1)
        chipconseillerHome.clickLetUsContactYou()
        chipconseillerHome.verifyThankYouMsgExpert(data.thankyouMsgExpert)
                       
    })  

    it('Verify the validations of Stay Informed form', () => {
        
        chipconseillerHome.clickSubscribe()
        chipconseillerHome.verifyErrMsgEmailStayInformed(data.errMsgEmailAddress)
        chipconseillerHome.verifyErrMsgProfessionStayInformed(data.errMsgProfessional)
        
                       
    })  

    it('Verify the successfull form submission for Stay Informed form', () => {
        
       
        chipconseillerHome.enterEmailAddress(data.email)
        chipconseillerHome.enterProfession(data.selectCategoryWealth)
        chipconseillerHome.clickSubscribe()
        chipconseillerHome.verifyThankYouMsgStayInformed(data.thankYouMsgStay)
                       
    })  
})
