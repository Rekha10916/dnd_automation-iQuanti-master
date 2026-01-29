import { log } from "console";
import { gl } from "../../../page-selectors/open/glMarketing/glMarketingPage";

/// <reference types="cypress" />

export const clickContactUs = () => {
    gl.elements.contactUs().click()
}

export const verifyHeadingInContactUsPopup = (webElement, message) => {
    webElement.should('have.text', message)
}

export const clickContactUsPopupCrossIcon = (webElement) => {
    webElement.click()
}

export const selectAnnualRevenue = (webElement, annualRevenue) => {
    webElement.select(annualRevenue)
}

export const enterBusinessEmail = (webElement, businessEmail) => {
    webElement.type(businessEmail, {force:true})
}

export const enterFullName = (webElement, fullName) => {
    webElement.type(fullName, {force:true})
}

export const enterPhoneNumber = (webElement, phoneNumber) => {
    webElement.type(phoneNumber, {force:true})
}

export const enterBusinessName = (webElement, businessName) => {
    webElement.type(businessName, {force:true})
}

export const enterZipCode = (webElement, zipCode) => {
    webElement.type(zipCode, {force:true})
}

export const clickSubmit = (webElement) => {
    webElement.click()
}

export const verifyContactUsSuccessMessage = (webElement, message) => {
    webElement.should('have.text', message)
}

export const clickPrivacyStatementLink = (webElement) => {
    webElement.invoke('removeAttr', 'target').click({force:true})
}

export const clickRightSliderButton = () => {
    gl.elements.buttonRightSlider().click()
}

export const clickLeftSliderButton = () => {
    gl.elements.buttonLeftSlider().click()
}

export const verifyIncreaseEfficiencyTabIsActiveByDefault = () => {
    gl.elements.tabIncreaseEfficiency().should('have.class', 'active')
}

export const clickIncreaseEfficiencyLearnMore = () => {
    gl.elements.buttonIncreaseLearnMore().click()
}

export const browserBack = () => {
    cy.go(-1)
}

export const clickIncreaseEfficiencySeeProducts = () => {
    gl.elements.buttonIncreaseSeeProducts().click()
}

export const verifyCurrentUrl = (url) => {
    cy.url().should('eq', url)
}

export const clickOptimizeCashFlowTab = () => {
    gl.elements.tabOptimizeCashFlow().click()
}

export const clickOptimizeCashFlowLearnMore = () => {
    gl.elements.buttonOptimizeCashLearnMore().click()
}

export const clickOptimizeCashFlowSeeProducts = () => {
    gl.elements.buttonOptimizeCashSeeProducts().click()
}

export const clickSecurityAndControlTab = () => {
    gl.elements.tabSecurityAndControl().click()
}

export const clickSecurityAndControlLearnMore = () => {
    gl.elements.buttonSecurityLearnMore().click()
}

export const clickSecurityAndControlSeeProducts = () => {
    gl.elements.buttonSecuritySeeProducts().click()
}

export const clickAccessToCaptialTab = () => {
    gl.elements.tabAccessToCapital().click()
}

export const clickAccessToCaptialLearnMore = () => {
    gl.elements.buttonCapitalLearnMore().click()
}

export const clickAccessToCaptialSeeProducts = () => {
    gl.elements.buttonCapitalSeeProducts().click()
}

export const clickCostSavingsTab = () => {
    gl.elements.tabCostSavings().click()
}

export const clickCostSavingsLearnMore = () => {
    gl.elements.buttonCostSavingsLearnMore().click()
}

export const clickCostSavingsSeeProducts = () => {
    gl.elements.buttonCostSavingsSeeProducts().click()
}

export const clickPlayVideo = () => {
    gl.elements.imagePlayVideo().click()
}

export const verifyInsightArticle_1_OpenInNewTab = () => {
    gl.elements.linkInsight1().should('have.attr', 'target', '_blank')
}

export const clickInsightArticle_1 = () => {
    gl.elements.linkInsight1().invoke('removeAttr', 'target').click({force:true})
}

export const verifyInsightArticle_2_OpenInNewTab = () => {
    gl.elements.linkInsight2().should('have.attr', 'target', '_blank')
}

export const clickInsightArticle_2 = () => {
    gl.elements.linkInsight2().invoke('removeAttr', 'target').click({force:true})
}

export const verifyInsightArticle_3_OpenInNewTab = () => {
    gl.elements.linkInsight3().should('have.attr', 'target', '_blank')
}

export const clickInsightArticle_3 = () => {
    gl.elements.linkInsight3().invoke('removeAttr', 'target').click({force:true})
}

export const clickInsightReadMore = () => {
    gl.elements.linkInsightReadMore().click()
}

export const clickOutcomesMenu = () => {
    gl.elements.menuOutcomes().click()
}

export const verifyOutcomesSubMenuCount = () => {
    gl.elements.menuOutcomesList().should('have.length', 5)
}

export const verifyOutcomesSubMenuTexts = (subMenuList) => {
    gl.elements.menuOutcomesList().each((element, index) => {
        cy.wrap(element).should('contain.text', subMenuList[index])
    })
}

export const verifyOutcomesSubMenuUrls = (subMenuUrls) => {
    gl.elements.menuOutcomesList().each((element, index) => {
        cy.wrap(element)
        .should('be.visible')
        .should('have.attr', 'href', subMenuUrls[index])
    })
}

export const clickPaymentSolutionsMenu = () => {
    gl.elements.menuPaymentSolution().click()
}

export const verifyPaymentSolutionsSubMenuCount = () => {
    gl.elements.menuPaymentSolutionsList().should('have.length', 5)
}

export const verifyPaymentSolutionsSubMenuTexts = (subMenuList) => {
    gl.elements.menuPaymentSolutionsList().each((element, index) => {
        cy.wrap(element).should('contain.text', subMenuList[index])
    })
}

export const verifyPaymentSolutionsSubMenuUrls = (subMenuUrls) => {
    gl.elements.menuPaymentSolutionsList().each((element, index) => {
        cy.wrap(element)
        .should('be.visible')
        .should('have.attr', 'href', subMenuUrls[index])
    })
}

export const clickTravelRewardsMenu = () => {
    gl.elements.menuTravelRewards().click()
}

export const verifyTravelRewardsSubMenuCount = () => {
    gl.elements.menuTravelRewardsList().should('have.length', 3)
}

export const verifyTravelRewardsSubMenuTexts = (subMenuList) => {
    gl.elements.menuTravelRewardsList().each((element, index) => {
        cy.wrap(element).should('contain.text', subMenuList[index])
    })
}

export const verifyTravelRewardsSubMenuUrls = (subMenuUrls) => {
    gl.elements.menuTravelRewardsList().each((element, index) => {
        cy.wrap(element)
        .should('be.visible')
        .should('have.attr', 'href', subMenuUrls[index])
    })
}

export const clickInsightsMenu = () => {
    gl.elements.menuInsights().click()
}

export const clickOptimizeCashFlowSubMenu = () => {
    gl.elements.subMenuOptimizeCashFlow().click()
}

export const verifyAmericanExpressCardTabActivatedByDefault = () => {
    gl.elements.tabAmericanExpressCorporateCards().should('have.class', 'active')
}

export const verifyAmericanExpressCardHeading = (message) => {
    gl.elements.americanExpressCardsHeading().should('contain.text', message)
}

export const clickAmericanExpressCardSeeProductsButton = () => {
    gl.elements.buttonAmericanExpressSeeProdeucts().click()
}

export const clickBuyerInitiatedPaymentsTab = () => {
    gl.elements.tabBuyerInitiatedPayments().click()
}

export const verifyBuyerInitiatedPaymentsHeading = (message) => {
    gl.elements.buyerInitiatedPaymentsHeading().should('contain.text', message)
}

export const clickBuyerInitiatedPaymentsSeeProductsButton = () => {
    gl.elements.buttonInitiatedPaymentsSeeProducts().click({force:true})
}

export const clickLetsTalkButton = () => {
    gl.elements.buttonLetsTalk().click()
}

export const clickIncreaseEfficiencySubMenu = () => {
    gl.elements.subMenuIncreaseEfficiency().click()
}

export const verifyAmericanExpCorporateCardsTabIsActive = () => {
    gl.elements.tabAmericanExpCorporateCards().should('have.class', 'active')
}

export const clickAndVerifyHeadingForAllProductTabs_IE = (headingList) => {
    var iterate = 0
    gl.elements.tabsIncreaseEfficiencyProductsAndBenefitsList().each((element1, index) => {
        cy.wrap(element1).click()
        gl.elements.headingIncreaseEfficiencyAllProductsAndBenefits().eq(iterate)
        .should('contain.text', headingList[index])
        if (iterate == 0)
            iterate = iterate + 2;
        else
            iterate = iterate + 1;
    })
}

export const VerifySeeProductsLinksForAllProductTabs_IE = (href) => {
    var iterate = 0
    gl.elements.tabsIncreaseEfficiencyProductsAndBenefitsList().each((element1, index) => {
        cy.wrap(element1).click()
        gl.elements.buttonIncreaseEfficiencySeeProductsList().eq(iterate)
        .should('be.visible')
        .should('have.attr', 'href', href)
        if (iterate == 0)
            iterate = iterate + 2;
        else
            iterate = iterate + 1;
    })
}

export const verifyTile_04_isActive = () => {
    gl.elements.tile_04_UnderCarouselSection().should('have.class', 'active')
}

export const verifyTile_05_isActive = () => {
    gl.elements.tile_05_underCarouselSection().should('have.class', 'active')
}

export const verifyVideoIsPlaying = () => {
    gl.elements.videoActive().should('have.class', 'activeVideo')
}