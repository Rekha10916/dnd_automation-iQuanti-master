/* eslint-disable @typescript-eslint/explicit-function-return-type */
/* eslint-disable @typescript-eslint/explicit-module-boundary-types */
import { referAClient } from '../../../page-selectors/chip/Chipconseiller/referAClientPage'

export const clickMenuItemReferClient = () => {
    referAClient.elements.menuItemReferClient().click()
}

export const clickSendreferral = () => {
    referAClient.elements.buttonSendreferral().click()
}

export const verifyErrorMsgFirstNameBorrower1 = (msg) => {
    referAClient.elements.errorMsgFirstNameBorrower1().should('be.visible').should('have.text', msg)
}

export const verifyErrorMsgLastNameBorrower1 = (msg) => {
    referAClient.elements.errorMsgLastNameBorrower1().should('be.visible').should('have.text', msg)
}

export const verifyErrorMsgGenderBorrower1 = (msg) => {
    referAClient.elements.errorMsgGenderBorrower1().should('be.visible').should('have.text', msg)
}

export const verifyErrorMsgDOBBorrower1 = (msg) => {
    referAClient.elements.errorMsgDOBBorrower1().should('be.visible').should('have.text', msg)
}

export const verifyErrorMsgPhoneBorrower1 = (msg) => {
    referAClient.elements.errorMsgPhoneBorrower1().should('be.visible').should('have.text', msg)
}

export const verifyErrorMsgMaritalBorrower1 = (msg) => {
    referAClient.elements.errorMsgMaritalBorrower1().should('be.visible').should('have.text', msg)
}

export const verifyErrorMsgStreetBorrower1 = (msg) => {
    referAClient.elements.errorMsgStreetBorrower1().should('be.visible').should('have.text', msg)
}

export const verifyErrorMsgCityBorrower1 = (msg) => {
    referAClient.elements.errorMsgCityBorrower1().should('be.visible').should('have.text', msg)
}

export const verifyErrorMsgProvinceBorrower1 = (msg) => {
    referAClient.elements.errorMsgProvinceBorrower1().should('be.visible').should('have.text', msg)
}

export const verifyErrorMsgPostalBorrower11 = (msg) => {
    referAClient.elements.errorMsgPostalBorrower1().should('be.visible').should('have.text', msg)
}

export const verifyErrorMsgPropertyValueBorrower1 = (msg) => {
    referAClient.elements.errorMsgPropertyValueBorrower1().should('be.visible').should('have.text', msg)
}

export const verifyErrorMsgPropertyTypeBorrower1 = (msg) => {
    referAClient.elements.errorMsgPropertyTypeBorrower1().should('be.visible').should('have.text', msg)
}

export const verifyErrorMsgFirstNameAdvisor = (msg) => {
    referAClient.elements.errorMsgFirstNameAdvisor().should('be.visible').should('have.text', msg)
}

export const verifyErrorMsgLastNameAdvisor = (msg) => {
    referAClient.elements.errorMsgLastNameAdvisor().should('be.visible').should('have.text', msg)
}

export const verifyErrorMsgJobTitleAdvisor = (msg) => {
    referAClient.elements.errorMsgJobTitleAdvisor().should('be.visible').should('have.text', msg)
}

export const verifyErrorMsgOrgNameAdvisor = (msg) => {
    referAClient.elements.errorMsgOrgNameAdvisor().should('be.visible').should('have.text', msg)
}

export const verifyErrorMsgRefChannelAdvisor = (msg) => {
    referAClient.elements.errorMsgRefChannelAdvisor().should('be.visible').should('have.text', msg)
}

export const verifyErrorMsgPostalAdvisor = (msg) => {
    referAClient.elements.errorMsgPostalAdvisor().should('be.visible').should('have.text', msg)
}

export const verifyErrorMsgCityAdvisor = (msg) => {
    referAClient.elements.errorMsgCityAdvisor().should('be.visible').should('have.text', msg)
}

export const verifyErrorMsgProvinceAdvisor = (msg) => {
    referAClient.elements.errorMsgProvinceAdvisor().should('be.visible').should('have.text', msg)
}

export const verifyErrorMsgPhoneAdvisor = (msg) => {
    referAClient.elements.errorMsgPhoneAdvisor().should('be.visible').should('have.text', msg)
}

export const verifyErrorMsgClientconsent = (msg) => {
    referAClient.elements.errorMsgClientConsent().should('be.visible').should('have.text', msg)
}

export const verifyErrorMsgCaptcha = (msg) => {
    referAClient.elements.errorMsgCaptcha().should('be.visible').should('have.text', msg)
}

export const enterFirstNameBorrower1 = (data) => {
    referAClient.elements.inputFirstNameBorrower1().type(data)
}

export const enterLastNameBorrower1 = (data) => {
    referAClient.elements.inputLastNameBorrower1().type(data)
}

export const enterGenderBorrower1 = (data) => {
    referAClient.elements.selectGenderBorrower1().select(data)
}

export const enterDOBBorrower1 = (data) => {
    referAClient.elements.inputDOBBorrower1().type(data, {force: true})
}

export const enterPhoneBorrower1 = (data) => {
    referAClient.elements.inputPhoneBorrower1().type(data)
}

export const enterEmailBorrower1 = (data) => {
    referAClient.elements.inputEmailBorrower1().type(data)
}

export const enterMaritalBorrower1 = (data) => {
    referAClient.elements.selectMaritalBorrower1().select(data)
}

export const enterStreetBorrower1 = (data) => {
    referAClient.elements.inputStreetBorrower1().type(data)
}

export const enterCityBorrower1 = (data) => {
    referAClient.elements.inputCityBorrower1().type(data)
}

export const enterPostalBorrower1 = (data) => {
    referAClient.elements.inputPostalBorrower1().type(data)
}

export const enterProvinceBorrower1 = (data) => {
    referAClient.elements.selectProvinceBorrower1().select(data)
}

export const enterPropertyValueBorrower1 = (data) => {
    referAClient.elements.inputPropertyValueBorrower1().type(data)
}

export const enterPropertyTypeBorrower1 = (data) => {
    referAClient.elements.selectPropertyTypeBorrower1().select(data)
}

export const enterSecuredDebtBorrower1 = (data) => {
    referAClient.elements.inputSecuredDebtBorrower1().type(data)
}

export const expandBorrower2 = () => {
    referAClient.elements.buttonExpandBorrower2().click({ force: true })
}

export const enterFirstNameBorrower2 = (data) => {
    referAClient.elements.inputFirstNameBorrower2().type(data)
}

export const enterLastNameBorrower2 = (data) => {
    referAClient.elements.inputLastNameBorrower2().type(data)
}

export const enterGenderBorrower2 = (data) => {
    referAClient.elements.selectGenderBorrower2().select(data)
}

export const enterDOBBorrower2 = (data) => {
    referAClient.elements.inputDOBBorrower2().type(data, {force: true})
}

export const enterPhoneBorrower2 = (data) => {
    referAClient.elements.inputPhoneBorrower2().type(data, { force: true })
}

export const enterEmailBorrower2 = (data) => {
    referAClient.elements.inputEmailBorrower2().type(data)
}

export const enterMaritalBorrower2 = (data) => {
    referAClient.elements.selectMaritalBorrower2().select(data)
}

export const selectNewPartnerYes = () => {
    referAClient.elements.radioNewPartnerYes().click({ multiple: true, force: true })
}

export const enterFirstNameAdvisor = (data) => {
    referAClient.elements.inputFirstNameAdvisor().type(data)
}

export const enterLastNameAdvisor = (data) => {
    referAClient.elements.inputLastNameAdvisor().type(data)
}

export const enterJobTitleAdvisor = (data) => {
    referAClient.elements.inputJobTitleAdvisor().type(data)
}

export const enterOrgNameAdvisor = (data) => {
    referAClient.elements.inputOrgNameAdvisor().type(data)
}

export const enterRefChannelAdvisor = (data) => {
    referAClient.elements.selectRefChannelAdvisor().select(data)
}

export const enterPostalAdvisor = (data) => {
    referAClient.elements.inputPostalAdvisor().type(data)
}

export const enterCityAdvisor = (data) => {
    referAClient.elements.inputCityAdvisor().type(data)
}

export const enterProvinceAdvisor = (data) => {
    referAClient.elements.selectProvinceAdvisor().select(data)
}

export const enterPhoneAdvisor = (data) => {
    referAClient.elements.inputPhoneAdvisor().type(data)
}

export const enterEmailAdvisor = (data) => {
    referAClient.elements.inputEmailAdvisor().type(data)
}

export const selectClientconsentcheckbox = (data) => {
    referAClient.elements.SelectClientconsent().click()
}

export const verifySuccessMessage = (msg) => {
    referAClient.elements.successMsg().should('be.visible').should('have.text', msg)
}

export const enterProfession = (data) => {
    referAClient.elements.selectProfession().select(data)
}

export const enterEmail = (data) => {
    referAClient.elements.inputEmail().type(data, { force: true })
}

export const verifySuccessMsgStayInformed = (msg) => {
    referAClient.elements.successMsgStayInformed().should('be.visible').should('have.text', msg)
}

export const clickSubscribe = () => {
    referAClient.elements.buttonSubscribe().click()
}

export const clickSignUpForUpdates = () => {
    referAClient.elements.buttonSignUpForUpdates().click()
}

export const clickClose = () => {
    referAClient.elements.buttonClose().click()
}

export const clickLetUsContactYou = () => {
    referAClient.elements.buttonLetUsContactYou().click()
}

export const enterProfessionExpert = (data) => {
    referAClient.elements.selectProfessionExpert().select(data)
}

export const enterFullNameExpert = (data) => {
    referAClient.elements.inputFullnameExpert().type(data, { force: true })
}

export const enterPhoneExpert = (data) => {
    referAClient.elements.inputPhoneExpert().type(data, { force: true })
}

export const enterEmailAddressExpert = (data) => {
    referAClient.elements.inputEmailExpert().type(data)
}

export const enterPostalCodeExpert = (data) => {
    referAClient.elements.inputPostalCodeExpert().type(data)
}

export const verifyThankYouMsgExpert = (msg) => {
    referAClient.elements.thankyouMsgExpert().should('be.visible').should('contain.text', msg)
}

export const clickLetUsContactYouExpert = () => {
    referAClient.elements.buttonLetUsContactYouExpert().click()
}

export const clickCloseExpert = () => {
    referAClient.elements.buttonCloseExpert().click()
}

export const clickExpert = () => {
    referAClient.elements.buttonExpert().click()
}