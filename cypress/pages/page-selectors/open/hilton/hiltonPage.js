export class HiltonPage {
    constructor () {
        this.elements = {
            menuItemApplyForCard: () => cy.get('a.stickyApply'),
            menuItemCompareAllCards: () => cy.get('a.stickyCompare'),
            menuItemExploreHiltonHonors: () => cy.get('a.stickyExplore'),
            headerLogo: () => cy.get('#header-logo'),
            bannerBaseCard: () => cy.get('#banner_base'),
            bannerSurpassCard: () => cy.get('#banner_surpass'),
            bannerAspireCard: () => cy.get('#banner_aspire'),
            bannerBusiness: () => cy.get('#banner_business'),
            tabHiltonHonorElite: (tab) => cy.get(`#${tab}`),
            divHiltonHonorElite: (tab) => cy.get(`div.tab_details.${tab}`),
            hiltonHonorEliteActiveTabText: () => cy.get("div.tab_details.activeDel h3:not(h3[style='display: none;'])"),
            buttonClearFilter: () => cy.get('button.clearfilter'),
            compareRadioPersonal: () => cy.get('#personal'),
            compareRadioBusiness: () => cy.get('#business_card'),
            compareRadioEverydayExpenses: () => cy.get('#expenses'),
            compareRadioOnlineRetail: () => cy.get('#online'),
            compareRadioTravel: () => cy.get('#travel'),
            compareRadioNoAnnualFee: () => cy.get('#no_fee'),
            compareRadioLuxuryStays: () => cy.get('#luxury_travel'),
            compareRadioBusinessBenefits: () => cy.get('#business_benefits'),
            compareBaseCard: () => cy.get('#hilton_honors'),
            compareSurpassCard: () => cy.get('#surpass'),
            compareAspireCard: () => cy.get('#aspire'),
            compareBusinessCard: () => cy.get('#business'),
            buttonSeeMoreBenefits: () => cy.get('div.compare_col:not(div[style="display: none;"]) div.benefits_btn'),
            benefitDetailsBlock: () => cy.get('div.compare_col:not(div[style="display: none;"]) div.benefit_details'),
            checkboxCardComparison: (card) => cy.get(`#${card}Checked`),
            buttonCompareNow: () => cy.get('#comparenow'),
            popupHeading: () => cy.get('h2.popuphead'),
            popupCardDetails: (card) => cy.get(`#pop_${card}`),
            buttonSeeMoreBenefitsPopup: () => cy.get('section.popup div.compare_col:not(div[style="display: none;"]) div.benefits_btn'),
            benefitDetailsBlockPopup: () => cy.get('section.popup div.compare_col:not(div[style="display: none;"]) div.benefit_details'),
            rewardsSlider: () => cy.get('#sliderRange'),
            selectedReward: () => cy.get('div.pointValues span.selected')
        }
    }
}

export const hilton = new HiltonPage()
