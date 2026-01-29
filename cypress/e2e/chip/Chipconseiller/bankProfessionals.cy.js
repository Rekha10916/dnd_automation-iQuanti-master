import { solveCaptcha } from '../../../pages/commands/utils'
import * as bankProfessionals from '../../../pages/commands/chip/Chipconseiller/bankProfessionalsCommands'

describe('Chipconseiller.ca - bankProfessionals', () => {
    let data

    before(() => {
        cy.clearLocalStorage()
        cy.clearCookies()
        cy.exec('del /q "cypress\\downloads\\*.*"', { log: true, failOnNonZeroExit: false })
        cy.exec('rm cypress/downloads/*', { log: true, failOnNonZeroExit: false })
        cy.fixture('testData/chip/Chipconseiller/bankProfessionalsData').then((testData) => {
            data = testData
        })
    })
    beforeEach(() => {
        cy.visitUrl(Cypress.env('ChipconseillerCaUrl'))
    })

    
    it('Verify the validations for Expery Sales Support form', () => {
        bankProfessionals.clickMenuItemBankProfessionals()
        bankProfessionals.clickLetUsContactYou()
        bankProfessionals.verifyErrMsgFullName(data.errMsgname)
        bankProfessionals.verifyErrMsgPhoneNumber(data.errMsgPhoneNumber)
        bankProfessionals.verifyErrMsgEmailAddress(data.errMsgEmailAddress)
        bankProfessionals.verifyErrMsgProfession(data.errMsgProfessional)
        bankProfessionals.verifyErrMsgPostalCodeExpert(data.errMsgPostalCode)
        
    })   
    
    it('Verify the successfull form submission for Expert Sales Support form', () => {
        
        bankProfessionals.clickMenuItemBankProfessionals()
        bankProfessionals.enterFullNameExpert(data.fullName)
        bankProfessionals.enterPhoneExpert(data.phoneNumber)
        bankProfessionals.enterEmailAddressExpert(data.email)
        bankProfessionals.enterProfessionExpert(data.selectCategoryBank)
        bankProfessionals.enterPostalCodeExpert(data.postalN0p0A1)
        bankProfessionals.clickLetUsContactYou()
        bankProfessionals.verifyThankYouMsgExpert(data.thankyouMsgExpert)
                       
    })  

    it('Verify the validations of Stay Informed form', () => {
        bankProfessionals.clickMenuItemBankProfessionals()
        bankProfessionals.clickSubscribe()
        bankProfessionals.verifyErrMsgEmailStayInformed(data.errMsgEmailAddress)
        bankProfessionals.verifyErrMsgProfessionStayInformed(data.errMsgProfessional)
        
                       
    })  

    it('Verify the successfull form submission for Stay Informed form', () => {
        
        bankProfessionals.clickMenuItemBankProfessionals()
        bankProfessionals.enterEmailAddress(data.email)
        bankProfessionals.enterProfession(data.selectCategoryBank)
        bankProfessionals.clickSubscribe()
        bankProfessionals.verifyThankYouMsgStayInformed(data.thankYouMsgStay)
                       
    }) 
})
