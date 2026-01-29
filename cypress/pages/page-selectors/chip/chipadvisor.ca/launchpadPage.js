export class LaunchpadPage {
    constructor () {
        this.elements = {
            
            menuItemLaunchpad: () => cy.xpath("//header[@class='header-desktop-responsive']/div/div/div/nav/ul/li/ul/li/a[contains(text(),'Partner Launchpad')]"),
            buttonSubmit: () => cy.get("input[value='Submit']"),
            errMsgFirstName: () => cy.get('p.first_name + div + p.error'),
            errMsgLastName: () => cy.get('p.last_name + div + p.error'),
            errMsgEmail: () => cy.get('p.email + div + p.error'),
            errMsgPhone: () => cy.get('p.phone + div + p.error'),
            errMsgPostal: () => cy.get('p.zip + div + p.error'),
            errMsgCompany: () => cy.get('p.company + div + p.error'),
            errMsgWebsite: () => cy.get('p.website + div + p.error'),
            errMsgCaptcha: () => cy.get('#error_for_Recaptchapi_Recaptcha + p.error'),
            successMsg: () => cy.get('div.container h1'),
            inputFirstName: () => cy.xpath("//p[@class='form-field  first_name pd-text required    ']/input"),
            inputLastName: () => cy.get('p.last_name input'),
            inputEmail: () => cy.get('p.email input'),
            inputPhone: () => cy.get('p.phone input'),
            inputPostal: () => cy.get('p.zip input'),
            inputCompany: () => cy.get('p.company input'),
            inputWebsite: () => cy.get('p.website input')
        }
    }
}

export const launchpad = new LaunchpadPage()
