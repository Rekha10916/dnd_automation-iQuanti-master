/* eslint-disable @typescript-eslint/explicit-function-return-type */
/* eslint-disable @typescript-eslint/explicit-module-boundary-types */
import { launchpad } from '../../../page-selectors/chip/chipadvisor.ca/launchpadPage'

export const clickMenuItemLaunchpad = () => {
    //launchpad.elements.menuItemResources().trigger('mouseover')
    //launchpad.elements.menuItemLaunchpad().click({force: true})
    launchpad.elements.menuItemLaunchpad().then(($link) => {
        const url = $link.prop('href'); 
    
        cy.visit(url);

    })
}

export const clickSubmit = () => {
    launchpad.elements.buttonSubmit().click()
}

export const verifyErrorMsgFirstName = (msg) => {
    launchpad.elements.errMsgFirstName().should('be.visible').should('contain.text', msg)
}

export const verifyErrorMsgLastName = (msg) => {
    launchpad.elements.errMsgLastName().should('be.visible').should('contain.text', msg)
}

export const verifyErrorMsgEmail = (msg) => {
    launchpad.elements.errMsgEmail().should('be.visible').should('contain.text', msg)
}

export const verifyErrorMsgPhone = (msg) => {
    launchpad.elements.errMsgPhone().should('be.visible').should('contain.text', msg)
}

export const verifyErrorMsgPostal = (msg) => {
    launchpad.elements.errMsgPostal().should('be.visible').should('contain.text', msg)
}

export const verifyErrorMsgCompany = (msg) => {
    launchpad.elements.errMsgCompany().should('be.visible').should('contain.text', msg)
}

export const verifyErrorMsgWebsite = (msg) => {
    launchpad.elements.errMsgWebsite().should('be.visible').should('contain.text', msg)
}

export const verifyErrorMsgCaptcha = (msg) => {
    launchpad.elements.errMsgCaptcha().should('be.visible').should('contain.text', msg)
}

export const verifySuccessMsg = (msg) => {
    launchpad.elements.successMsg().should('be.visible').should('have.text', msg)
}

export const verifySuccessUrl = (url) => {
    cy.url().should('equal', url)
}

export const enterFirstName = (data) => {
    launchpad.elements.inputFirstName().type(data)
}

export const enterLastName = (data) => {
    launchpad.elements.inputLastName().type(data)
}

export const enterEmail = (data) => {
    launchpad.elements.inputEmail().type(data)
}

export const enterPhone = (data) => {
    launchpad.elements.inputPhone().type(data)
}

export const enterPostal = (data) => {
    launchpad.elements.inputPostal().type(data)
}

export const enterCompany = (data) => {
    launchpad.elements.inputCompany().type(data)
}

export const enterWebiste = (data) => {
    launchpad.elements.inputWebsite().type(data)
}
