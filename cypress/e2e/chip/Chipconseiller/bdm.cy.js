import { solveCaptcha } from '../../../pages/commands/utils'
import * as bdm from '../../../pages/commands/chip/Chipconseiller/bdmCommands'

describe('Chipconseiller - BDM', () => {
    let data

    before(() => {
        cy.clearLocalStorage()
        cy.clearCookies()
        cy.exec('del /q "cypress\\downloads\\*.*"', { log: true, failOnNonZeroExit: false })
        cy.exec('rm cypress/downloads/*', { log: true, failOnNonZeroExit: false })
        cy.fixture('testData/chip/Chipconseiller/bdmData').then((testData) => {
            data = testData
        })
    })
    beforeEach(() => {
        cy.visitUrl(Cypress.env('ChipconseillerCaUrl'))
        //cy.visitUrl(
              // Cypress.env('RebuildChipconseillerCaUrl'),
               //Cypress.env('RebuildChipadvisorUsername'),
               //Cypress.env('RebuildChipadvisorPassword')
            //)
    })

    it('Verify the validation for blank postal code and Submit', () => {
        bdm.clickMenuItemBdm()
        bdm.clickSearch()
        bdm.verifyErrMsgForBothFields(data.errMsgCommon)
    })

    it('Verify the validation for incorrect postal code and Channel as Bank Professional', () => {
        bdm.clickMenuItemBdm()
        bdm.enterPostalCode(data.postalIncorrect)
        bdm.clickSearch()
        bdm.verifyErrMsgPostalCode(data.errMsgPostal)
                
    })

    it('Verify the validation for invalid postal code and Channel as Bank Professional', () => {
        bdm.clickMenuItemBdm()
        bdm.enterPostalCode(data.postalInvalid)
        bdm.clickSearch()
        //bdm.verifyMsgInvalidPostalCode(data.msgInvalidContent)
                
    })

    it('Verify the successful form submission with postal code A1A1A1', () => {
        bdm.clickMenuItemBdm()
        bdm.enterPostalCode(data.postalA1A1A1)
        bdm.clickSearch()
        
    })
    it('Verify the successful form submission with select category Mortgage Brokers', () => {
        bdm.clickMenuItemBdm()
        bdm.enterChannel(data.selectCategoryBroker)
        bdm.clickSearch()
        
    })

    it('Verify the successful form submission with select category Wealth Advisors', () => {
        bdm.clickMenuItemBdm()
        bdm.enterChannel(data.selectCategoryWealth)
        bdm.clickSearch()
        
    })

    it('Verify the successful form submission with select category Bank Professionals', () => {
        bdm.clickMenuItemBdm()
        bdm.enterChannel(data.selectCategoryBank)
        bdm.clickSearch()
        
    })

    it('Verify the successful form submission with postal code and Channel as Mortgage Broker', () => {
        bdm.clickMenuItemBdm()
        bdm.enterPostalCode(data.postalM1B1B1)
        bdm.enterChannel(data.selectCategoryBroker)
        bdm.clickSearch()
        
    })

    it('Verify the successful form submission with postal code and Channel as Wealth Advisor', () => {
        bdm.clickMenuItemBdm()
        bdm.enterPostalCode(data.postalM1B1B1)
        bdm.enterChannel(data.selectCategoryWealth)
        bdm.clickSearch()
        
    })

    it('Verify the successful form submission with postal code and Channel as Bank Professional', () => {
        bdm.clickMenuItemBdm()
        bdm.enterPostalCode(data.postalM1B1B1)
        bdm.enterChannel(data.selectCategoryBank)
        bdm.clickSearch()
        
    })

    it('Verify the successful form submission with postal code and select category', () => {
        bdm.clickMenuItemBdm()
        bdm.enterPostalCode(data.postalN0p0A1)
        bdm.enterChannel(data.selectCategoryBank)
        bdm.clickSearch()
        bdm.enterPostalCode(data.postalM1B1B1)
        bdm.enterChannel(data.selectCategoryWealth)
        bdm.clickSearch()
        bdm.enterPostalCode(data.postalA1A1A1)
        bdm.enterChannel(data.selectCategory)

        
    })

    it('Verify the validations for Book a call', () => {
        bdm.clickMenuItemBdm()
        bdm.enterPostalCode(data.postalM1B1B1)
        bdm.enterChannel(data.selectCategoryBank)
        bdm.clickSearch()
        bdm.clickBookACall()
        bdm.clickChat()
        bdm.verifyErrMsgFullName(data.errMsgname)
        bdm.verifyErrMsgPhoneNumber(data.errMsgPhoneNumber)
        bdm.verifyErrMsgEmailAddress(data.errMsgEmailAddress)
        bdm.verifyErrMsgProfession(data.errMsgProfessional)
        bdm.verifyErrMsgPostalCodeBookACall(data.errMsgPostalCodeBook)
        
    })    

    it('Verify the successfull form submission for Book a call', () => {
        bdm.clickMenuItemBdm()
        bdm.enterPostalCode(data.postalM1B1B1)
        bdm.enterChannel(data.selectCategoryBank)
        bdm.clickSearch()
        bdm.clickBookACall()
        bdm.enterFullName(data.fullName)
        bdm.enterPhone(data.phoneNumber)
        bdm.enterEmailAddress(data.email)
        bdm.enterProfession(data.selectProfession)
        bdm.enterPostalCodeBookACall(data.postalcodeBookACall)
        bdm.clickChat()
        bdm.verifyThankYouMsgBookACall(data.thankyouMsgBookACall)
                
    })  

    it('Verify the successfull form submission for Expert Sales Support', () => {
        bdm.clickMenuItemBdm()
        bdm.enterFullNameExpert(data.fullName)
        bdm.enterPhoneExpert(data.phoneNumber)
        bdm.enterEmailAddressExpert(data.email)
        bdm.enterProfessionExpert(data.selectProfession)
        bdm.enterPostalCodeExpert(data.postalN0p0A1)
        bdm.clickLetUsContactYou()
        bdm.verifyThankYouMsgExpert(data.thankyouMsgExpert)
                
    })  
})
