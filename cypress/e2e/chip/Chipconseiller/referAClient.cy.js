import { solveCaptcha } from '../../../pages/commands/utils'
import * as referClient from '../../../pages/commands/chip/Chipconseiller/referAClientCommands'


describe('chipadvisor.ca - Refer A Client', () => {
    let data

    before(() => {
        cy.clearLocalStorage()
        cy.clearCookies()
        cy.exec('del /q "cypress\\downloads\\*.*"', { log: true, failOnNonZeroExit: false })
        cy.exec('rm cypress/downloads/*', { log: true, failOnNonZeroExit: false })
        cy.fixture('testData/chip/Chipconseiller/referAClientData', 'utf-8').then((testData) => {
            data = testData
        })
    })
    beforeEach(() => {
        cy.visitUrl(Cypress.env('ChipconseillerCaUrl'))
        //cy.visitUrl(
             //  Cypress.env('RebuildChipconseillerCaUrl'),
             //  Cypress.env('RebuildChipadvisorUsername'),
             //  Cypress.env('RebuildChipadvisorPassword')
           // )
    })

    it('Verify the validation for all blank fields and Submit', () => {
        referClient.clickMenuItemReferClient()
        referClient.clickSendreferral()
        referClient.verifyErrorMsgFirstNameBorrower1(data.errorMsgFirstNameBorrower1)
        referClient.verifyErrorMsgLastNameBorrower1(data.errorMsgLastNameBorrower1)
        referClient.verifyErrorMsgGenderBorrower1(data.errorMsgGenderBorrower1)
        referClient.verifyErrorMsgDOBBorrower1(data.errorMsgDOBBorrower1)
        referClient.verifyErrorMsgPhoneBorrower1(data.errorMsgPhoneBorrower1)
        referClient.verifyErrorMsgMaritalBorrower1(data.errorMsgMaritalBorrower1)
        referClient.verifyErrorMsgStreetBorrower1(data.errorMsgStreetBorrower1)
        referClient.verifyErrorMsgCityBorrower1(data.errorMsgCityBorrower1)
        referClient.verifyErrorMsgProvinceBorrower1(data.errorMsgProvinceBorrower1)
        referClient.verifyErrorMsgPostalBorrower11(data.errorMsgPostalBorrower1)
        referClient.verifyErrorMsgPropertyValueBorrower1(data.errorMsgPropertyValueBorrower1)
        referClient.verifyErrorMsgPropertyTypeBorrower1(data.errorMsgPropertyTypeBorrower1)
        referClient.verifyErrorMsgFirstNameAdvisor(data.errorMsgFirstNameAdvisor)
        referClient.verifyErrorMsgLastNameAdvisor(data.errorMsgLastNameAdvisor)
        referClient.verifyErrorMsgJobTitleAdvisor(data.errorMsgJobTitleAdvisor)
        referClient.verifyErrorMsgOrgNameAdvisor(data.errorMsgOrgNameAdvisor)
        referClient.verifyErrorMsgRefChannelAdvisor(data.errorMsgRefChannelAdvisor)
        referClient.verifyErrorMsgPostalAdvisor(data.errorMsgPostalAdvisor)
        referClient.verifyErrorMsgCityAdvisor(data.errorMsgCityAdvisor)
        referClient.verifyErrorMsgProvinceAdvisor(data.errorMsgProvinceAdvisor)
        referClient.verifyErrorMsgPhoneAdvisor(data.errorMsgPhoneAdvisor)
        referClient.verifyErrorMsgClientconsent(data.errorMsgClientconsent)
    })
    it('Verify the validation for unsolved checkbox', () => {
        referClient.clickMenuItemReferClient()
        referClient.enterFirstNameBorrower1(data.firstNameBorrower1)
        referClient.enterLastNameBorrower1(data.lastNameBorrower1)
        referClient.enterGenderBorrower1(data.genderBorrower1)
        referClient.enterDOBBorrower1(data.DOBBorrower1)
        referClient.enterPhoneBorrower1(data.phoneBorrower1)
        referClient.enterEmailBorrower1(data.emailBorrower1)
        referClient.enterMaritalBorrower1(data.maritalBorrower1)
        referClient.enterStreetBorrower1(data.streetBorrower1)
        referClient.enterCityBorrower1(data.cityBorrower1)
        referClient.enterProvinceBorrower1(data.provinceBorrower1)
        referClient.enterPostalBorrower1(data.postalBorrower1)
        referClient.enterPropertyValueBorrower1(data.propertyValueBorrower1)
        referClient.enterPropertyTypeBorrower1(data.propertyTypeBorrower1)
        referClient.enterSecuredDebtBorrower1(data.securedDebtBorrower1)

        referClient.expandBorrower2()
        referClient.enterFirstNameBorrower2(data.firstNameBorrower2)
        referClient.enterLastNameBorrower2(data.lastNameBorrower2)
        referClient.enterGenderBorrower2(data.genderBorrower2)
        referClient.enterDOBBorrower2(data.dobBorrower2)
        referClient.enterPhoneBorrower2(data.phoneBorrower2)
        referClient.enterEmailBorrower2(data.emailBorrower2)
        referClient.enterMaritalBorrower2(data.maritalBorrower2)

        referClient.selectNewPartnerYes()
        referClient.enterFirstNameAdvisor(data.firstNameAdvisor)
        referClient.enterLastNameAdvisor(data.lastNameAdvisor)
        referClient.enterJobTitleAdvisor(data.jobTitleAdvisor)
        referClient.enterOrgNameAdvisor(data.orgNameAdvisor)
        referClient.enterRefChannelAdvisor(data.refChannelAdvisor)
        referClient.enterPostalAdvisor(data.postalAdvisor)
        referClient.enterCityAdvisor(data.cityAdvisor)
        referClient.enterProvinceAdvisor(data.provinceAdvisor)
        referClient.enterPhoneAdvisor(data.phoneAdvisor)
        referClient.enterEmailAdvisor(data.emailAdvisor)

        referClient.clickSendreferral()
        //referClient.verifyErrorMsgCaptcha(data.errorMsgCaptcha)
    })

    it('Verify the successful submit form', () => {
        referClient.clickMenuItemReferClient()
        referClient.enterFirstNameBorrower1(data.firstNameBorrower1)
        referClient.enterLastNameBorrower1(data.lastNameBorrower1)
        referClient.enterGenderBorrower1(data.genderBorrower1)
        referClient.enterDOBBorrower1(data.DOBBorrower1)
        referClient.enterPhoneBorrower1(data.phoneBorrower1)
        referClient.enterEmailBorrower1(data.emailBorrower1)
        referClient.enterMaritalBorrower1(data.maritalBorrower1)
        referClient.enterStreetBorrower1(data.streetBorrower1)
        referClient.enterCityBorrower1(data.cityBorrower1)
        referClient.enterProvinceBorrower1(data.provinceBorrower1)
        referClient.enterPostalBorrower1(data.postalBorrower1)
        referClient.enterPropertyValueBorrower1(data.propertyValueBorrower1)
        referClient.enterPropertyTypeBorrower1(data.propertyTypeBorrower1)
        referClient.enterSecuredDebtBorrower1(data.securedDebtBorrower1)

        referClient.expandBorrower2()
        referClient.enterFirstNameBorrower2(data.firstNameBorrower2)
        referClient.enterLastNameBorrower2(data.lastNameBorrower2)
        referClient.enterGenderBorrower2(data.genderBorrower2)
        referClient.enterDOBBorrower2(data.dobBorrower2)
        referClient.enterPhoneBorrower2(data.phoneBorrower2)
        referClient.enterEmailBorrower2(data.emailBorrower2)
        referClient.enterMaritalBorrower2(data.maritalBorrower2)

        referClient.selectNewPartnerYes()
        referClient.enterFirstNameAdvisor(data.firstNameAdvisor)
        referClient.enterLastNameAdvisor(data.lastNameAdvisor)
        referClient.enterJobTitleAdvisor(data.jobTitleAdvisor)
        referClient.enterOrgNameAdvisor(data.orgNameAdvisor)
        referClient.enterRefChannelAdvisor(data.refChannelAdvisor)
        referClient.enterPostalAdvisor(data.postalAdvisor)
        referClient.enterCityAdvisor(data.cityAdvisor)
        referClient.enterProvinceAdvisor(data.provinceAdvisor)
        referClient.enterPhoneAdvisor(data.phoneAdvisor)
        referClient.enterEmailAdvisor(data.emailAdvisor)
        referClient.selectClientconsentcheckbox()

        //solveCaptcha('div.g-recaptcha')
        referClient.clickSendreferral()
        //referClient.verifySuccessMessage(data.successMsg)
    })

    
    it('Verify successfull form submission for Signup for updates form', () => {
        referClient.clickMenuItemReferClient()
        referClient.clickSignUpForUpdates()
        referClient.enterEmail(data.emailAdvisor)
        referClient.enterProfession(data.selectProfessionMB)
        referClient.clickSubscribe()
        referClient.verifySuccessMsgStayInformed(data.successMsgStayInformed)
        referClient.clickClose()
        
    })

    it('Verify successfull form submission for Expert Sales Support form', () => {
        referClient.clickMenuItemReferClient()
        referClient.clickLetUsContactYouExpert()
        referClient.enterFullNameExpert(data.fullName)
        referClient.enterPhoneExpert(data.phoneExpert)
        referClient.enterEmailAddressExpert(data.emailExpert)
        referClient.enterProfessionExpert(data.selectProfessionMB)
        referClient.enterPostalCodeExpert(data.postalCodeK1K1K1)
        referClient.clickExpert()
        referClient.verifyThankYouMsgExpert(data.thankyouMsgExpert)
        referClient.clickCloseExpert()

        
        
    })
})
