export class MorganStanleyPage {
    constructor () {
        this.elements = {
            headerLogo: () => cy.get("a[title='Homepage']"),
            headerMyAccount: () => cy.get('#label-tab-open-myAccount'),
            myAccountMenu: () => cy.get('#label-tab-open-myAccount + label + div'),
            headerCards: () => cy.get('#label-tab-open-cards'),
            cardsMenu: () => cy.get('#label-tab-open-cards + label + div'),
            headerBanking: () => cy.get('#label-tab-open-bank'),
            bankingMenu: () => cy.get('#label-tab-open-bank + label + div'),
            headerTravel: () => cy.get('#label-tab-open-travel'),
            travelMenu: () => cy.get('#label-tab-open-travel + label + div'),
            headerRewards: () => cy.get('#label-tab-open-rewards'),
            rewardsMenu: () => cy.get('#label-tab-open-rewards + label + div'),
            headerBusiness: () => cy.get('#label-tab-open-business'),
            businessMenu: () => cy.get('#label-tab-open-business + label + div'),
            buttonSearch: () => cy.get('#searchButtonWrapper span'),
            searchTab: () => cy.get('#global-nav-search-box'),
            buttonHelp: () => cy.xpath("//div[@id='searchInputWrapper']/following-sibling::span[1]//a[span[text()='Help']]"),
            buttonLogin: () => cy.xpath("//a[span[text()='Log In']]"),
            buttonApplyNowPlatinum: () => cy.get("a[data-track^='Apply Now_Platinum']"),
            buttonApplyNowBlue: () => cy.get("a[data-track^='Apply Now_Blue']"),
            firstAccordian: () => cy.get('#headingOne button'),
            firstAccordianSection: () => cy.get('#collapseOne'),
            buttonLearnMorePlatinum: () => cy.get("a.bannerLearnmore[data-toggle='platinum']"),
            buttonLearnMoreBlue: () => cy.get("a.bannerLearnmore[data-toggle='bcp']"),
            learnMoreSectionPlatinum: () => cy.get('div.model_common.platinum'),
            learnMoreSectionBlue: () => cy.get('div.model_common.bcp'),
            bannerPlatinum: () => cy.get('div.banner.Platinum_banner'),
            bannerBlue: () => cy.get('div.banner.bcp_banner'),
            learnMorePlatinum: () => cy.get("a.learnMore.adobetag[data-toggle='platinum']"),
            learnMoreBlue: () => cy.get("a.learnMore.adobetag[data-toggle='bcp']")
        }
    }
}

export const morgan = new MorganStanleyPage()
