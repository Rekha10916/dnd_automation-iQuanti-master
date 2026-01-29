/* eslint-disable @typescript-eslint/explicit-function-return-type */
/* eslint-disable @typescript-eslint/explicit-module-boundary-types */
import { bdm } from '../../../page-selectors/chip/Chipconseiller/bdmPage'


export const clickMenuItemBdm = () => {
    bdm.elements.menuItemBdm().click({ force: true })
}

export const clickSearch = () => {
    bdm.elements.buttonSearch().click()
}

export const verifyErrMsgPostalCode = (msg) => {
    bdm.elements.errMsgPostalCode().should('be.visible').should('contain.text', msg)
}

export const verifyMsgInvalidPostalCode = (msg) => {
    bdm.elements.msgInvalidPostalCode().should('exist').and('be.visible').should('contain.text', msg)
}
export const verifyErrMsgForBothFields = (msg) => {
    bdm.elements.errMsgForBothFields().should('be.visible').should('contain.text', msg)
}

export const enterPostalCode = (data) => {
    bdm.elements.inputPostalCode().type(data)
}

export const enterChannel = (data) => {
    bdm.elements.selectInputChannel().select(data)
}

export const clickBookACall = () => {
    bdm.elements.buttonBookACall().click()
}

export const clickChat = () => {
    bdm.elements.buttonChat().click()
}

export const verifyErrMsgFullName = (msg) => {
    bdm.elements.errMsgFullName().should('be.visible').should('contain.text', msg)
}

export const verifyErrMsgPhoneNumber = (msg) => {
    bdm.elements.errMsgPhone().should('be.visible').should('contain.text', msg)
}

export const verifyErrMsgEmailAddress = (msg) => {
    bdm.elements.errMsgEmail().should('be.visible').should('contain.text', msg)
}

export const verifyErrMsgProfession = (msg) => {
    bdm.elements.errMsgProfession().should('be.visible').should('contain.text', msg)
}

export const verifyErrMsgPostalCodeBookACall = (msg) => {
    bdm.elements.errMsgPostalCodeBookACall().should('be.visible').should('contain.text', msg)
}

export const enterProfession = (data) => {
    bdm.elements.selectProfession().select(data)
}

export const enterFullName = (data) => {
    bdm.elements.inputFullname().type(data)
}

export const enterPhone = (data) => {
    bdm.elements.inputPhone().type(data, {force: true})
}

export const enterEmailAddress = (data) => {
    bdm.elements.inputEmail().type(data)
}

export const enterPostalCodeBookACall = (data) => {
    bdm.elements.inputPostalCodeBookACall().type(data)
}

export const verifyThankYouMsgBookACall = (msg) => {
    bdm.elements.thankyouMsgBookCall().should('be.visible').should('contain.text', msg)
}

export const enterProfessionExpert = (data) => {
    bdm.elements.selectProfessionExpert().select(data)
}

export const enterFullNameExpert = (data) => {
    bdm.elements.inputFullnameExpert().type(data)
}

export const enterPhoneExpert = (data) => {
    bdm.elements.inputPhoneExpert().type(data, {force: true})
}

export const enterEmailAddressExpert = (data) => {
    bdm.elements.inputEmailExpert().type(data)
}

export const enterPostalCodeExpert = (data) => {
    bdm.elements.inputPostalCodeExpert().type(data)
}

export const verifyThankYouMsgExpert = (msg) => {
    bdm.elements.thankyouMsgExpert().should('be.visible').should('contain.text', msg)
}

export const clickLetUsContactYou = () => {
    bdm.elements.buttonLetUsContactYou().click()
}