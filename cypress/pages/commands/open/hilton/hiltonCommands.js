import { expect } from 'chai'

import { hilton } from '../../../page-selectors/open/hilton/hiltonPage'

export const clickMenuItemApplyForCard = () => {
    hilton.elements.menuItemApplyForCard().click({ force: true })
}

export const clickMenuItemCompareAllCards = () => {
    hilton.elements.menuItemCompareAllCards().click({ force: true })
}

export const clickMenuItemExploreHiltonHonors = () => {
    hilton.elements.menuItemExploreHiltonHonors().click({ force: true })
}

export const clickHeaderLogo = () => {
    hilton.elements.headerLogo().click({ force: true })
}

export const verifyScrollTo = (scrl) => {
    cy.wait(1000)
    cy.window().its('scrollY').then(scrollY => {
        const scroll = Math.round(scrollY)

        // scroll.should('equal', scrl)
        cy.log(scroll)
        cy.log(scrl)
        expect(scroll).to.equal(scrl)
    })
}

export const hoverBaseCard = () => {
    hilton.elements.bannerBaseCard().trigger('mouseover')
}

export const hoverSurpassCard = () => {
    hilton.elements.bannerSurpassCard().trigger('mouseover')
}

export const hoverAspireCard = () => {
    hilton.elements.bannerAspireCard().trigger('mouseover')
}

export const hoverBusinessCard = () => {
    hilton.elements.bannerBusiness().trigger('mouseover')
}

export const verifyActiveTab = (tab, msg) => {
    hilton.elements.tabHiltonHonorElite(tab).should('have.class', 'activetab')
    hilton.elements.divHiltonHonorElite(tab).should('have.class', 'activeDel')
    hilton.elements.hiltonHonorEliteActiveTabText().should('contain.text', msg)
}

export const clickHiltonHonorsEliteTab = (tab) => {
    hilton.elements.tabHiltonHonorElite(tab).click({ force: true })
}

export const selectFilterPersonal = () => {
    hilton.elements.compareRadioPersonal().check({ force: true })
}

export const selectFilterBusiness = () => {
    hilton.elements.compareRadioBusiness().check({ force: true })
}

export const selectFilterEverydayExpenses = () => {
    hilton.elements.compareRadioEverydayExpenses().check({ force: true })
}

export const selectFilterOnlineRetail = () => {
    hilton.elements.compareRadioOnlineRetail().check({ force: true })
}

export const selectFilterTravel = () => {
    hilton.elements.compareRadioTravel().check({ force: true })
}

export const selectFilterNoAnnualFee = () => {
    hilton.elements.compareRadioNoAnnualFee().check({ force: true })
}

export const selectFilterLuxuryStays = () => {
    hilton.elements.compareRadioLuxuryStays().check({ force: true })
}

export const selectFilterBusinessBenefits = () => {
    hilton.elements.compareRadioBusinessBenefits().check({ force: true })
}

export const clearAllFilters = () => {
    hilton.elements.buttonClearFilter().click({ force: true })
}

export const verifyCompareSectionBaseCard = (status) => {
    if (status === 'visible') {
        hilton.elements.compareBaseCard().should('be.visible')
    }
    else {
        hilton.elements.compareBaseCard().should('not.be.visible')
    }
}

export const verifyCompareSectionSurpassCard = (status) => {
    if (status === 'visible') {
        hilton.elements.compareSurpassCard().should('be.visible')
    }
    else {
        hilton.elements.compareSurpassCard().should('not.be.visible')
    }
}

export const verifyCompareSectionAspireCard = (status) => {
    if (status === 'visible') {
        hilton.elements.compareAspireCard().should('be.visible')
    }
    else {
        hilton.elements.compareAspireCard().should('not.be.visible')
    }
}

export const verifyCompareSectionBusinessCard = (status) => {
    if (status === 'visible') {
        hilton.elements.compareBusinessCard().should('be.visible')
    }
    else {
        hilton.elements.compareBusinessCard().should('not.be.visible')
    }
}

export const clickSeeMoreBenfits = () => {
    hilton.elements.buttonSeeMoreBenefits().should('contain.text', 'See More Benefits').should('be.visible')
        .click({ force: true })
}

export const verifySeeMoreBenefitsExpanded = () => {
    hilton.elements.buttonSeeMoreBenefits().should('contain.text', 'See Less Benefits')
    hilton.elements.benefitDetailsBlock().should('be.visible')
}

export const selectCardCheckbox = (card) => {
    if (card === 'Base') {
        card = 'Honors'
    }
    hilton.elements.checkboxCardComparison(card).check({ force: true })
}

export const clickCompareNow = () => {
    hilton.elements.buttonCompareNow().click({ force: true })
}

export const verifyPopupHeading = (msg) => {
    hilton.elements.popupHeading().should('be.visible').should('contain.text', msg)
}

export const verifyVisiblePopupCardDetails = (card) => {
    if (card === 'Base') {
        card = 'Hilton'
    }
    hilton.elements.popupCardDetails(card.toLowerCase()).should('be.visible')
}

export const verifyHiddenPopupCardDetails = (card) => {
    if (card === 'Base') {
        card = 'Hilton'
    }
    hilton.elements.popupCardDetails(card.toLowerCase()).should('not.be.visible')
}

export const clickSeeMoreBenfitsPopup = () => {
    hilton.elements.buttonSeeMoreBenefitsPopup().first().scrollIntoView()
        .should('contain.text', 'See More Benefits')
        .should('be.visible')
        .click({ force: true })
}

export const verifySeeMoreBenefitsExpandedPopup = () => {
    hilton.elements.buttonSeeMoreBenefitsPopup().first().scrollIntoView()
        .should('contain.text', 'See Less Benefits')
    hilton.elements.benefitDetailsBlock().should('be.visible')
}

export const verifyCompareNoewDisabled = () => {
    hilton.elements.buttonCompareNow().should('be.disabled')
}

export const changeValueRewardsSlider = (val) => {
    hilton.elements.rewardsSlider().invoke('val', val).trigger('change')
}

export const verifySelectedReward = (reward) => {
    hilton.elements.selectedReward().should('contain.text', reward)
}
