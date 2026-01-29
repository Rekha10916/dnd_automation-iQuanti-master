import { expect } from 'chai'

import { morgan } from '../../../page-selectors/open/morganStanley/morganStanleyPage'

export const clickHederLogo = () => {
    morgan.elements.headerLogo().click()
}

export const clickHederMyAccount = () => {
    morgan.elements.headerMyAccount().click()
}

export const clickHederCards = () => {
    morgan.elements.headerCards().click()
}

export const clickHederBanking = () => {
    morgan.elements.headerBanking().click()
}

export const clickHederTravel = () => {
    morgan.elements.headerTravel().click()
}

export const clickHederRewards = () => {
    morgan.elements.headerRewards().click()
}

export const clickHederBusiness = () => {
    morgan.elements.headerBusiness().click()
}

export const verifyUrl = (url) => {
    cy.url().should('contain', url)
}

export const verifySubMenuMyAccount = () => {
    morgan.elements.myAccountMenu().should('be.visible')
}

export const verifySubMenuCards = () => {
    morgan.elements.cardsMenu().should('be.visible')
}

export const verifySubMenuBanking = () => {
    morgan.elements.bankingMenu().should('be.visible')
}

export const verifySubMenuTravel = () => {
    morgan.elements.travelMenu().should('be.visible')
}

export const verifySubMenuRewards = () => {
    morgan.elements.rewardsMenu().should('be.visible')
}

export const verifySubMenuBusiness = () => {
    morgan.elements.businessMenu().should('be.visible')
}

export const clickSearchButton = () => {
    morgan.elements.buttonSearch().click()
}

export const verifySearchTab = () => {
    morgan.elements.searchTab().should('be.visible')
}

export const clickHelpButton = () => {
    morgan.elements.buttonHelp().click()
}

export const clickLoginButton = () => {
    morgan.elements.buttonLogin().click()
}

export const clickApplyNowButtonPlatinum = () => {
    morgan.elements.buttonApplyNowPlatinum().invoke('removeAttr', 'target').click()
}

export const clickApplyNowButtonBlue = () => {
    morgan.elements.buttonApplyNowBlue().invoke('removeAttr', 'target').click()
}

export const clickFirstAccordian = () => {
    morgan.elements.firstAccordian().click()
}

export const verifyAccordianSectionVisibility = (status) => {
    if (status === 'visible') {
        morgan.elements.firstAccordianSection().should('have.class', 'show')
    }
    else {
        morgan.elements.firstAccordianSection().should('not.have.class', 'show')
    }
}

export const clickLearnMorePlatinum = () => {
    morgan.elements.buttonLearnMorePlatinum().click()
}

export const clickLearnMoreBlue = () => {
    morgan.elements.buttonLearnMoreBlue().click()
}

export const verifyLearnMoreSectionPlatinum = () => {
    morgan.elements.learnMoreSectionPlatinum().should('be.visible')
    morgan.elements.learnMoreSectionBlue().should('not.be.visible')
}

export const verifyLearnMoreSectionBlue = () => {
    morgan.elements.learnMoreSectionPlatinum().should('not.be.visible')
    morgan.elements.learnMoreSectionBlue().should('be.visible')
}

export const verifyBannerPlatinumVisible = () => {
    morgan.elements.bannerPlatinum().should('be.visible')
    morgan.elements.bannerBlue().should('not.be.visible')
}

export const verifyBannerBlueVisible = () => {
    morgan.elements.bannerPlatinum().should('not.be.visible')
    morgan.elements.bannerBlue().should('be.visible')
}

export const clickPlatniumLearnMore = () => {
    morgan.elements.learnMorePlatinum().click()
}

export const clickBlueLearnMore = () => {
    morgan.elements.learnMoreBlue().click()
}
