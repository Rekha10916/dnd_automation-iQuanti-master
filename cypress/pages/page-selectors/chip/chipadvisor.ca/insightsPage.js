export class InsightsPage {
    constructor () {
        this.elements = {
            menuItemBlog: () => cy.xpath("//header[@class='header-desktop-responsive']/div/div/div/nav/ul/li/ul/li/a[contains(text(),'Insights')]"),
            buttonSubscribe: () => cy.get('#subscribe-form-btn'),
            errMsgProfession: () => cy.get('#industry-error'),
            errMsgEmail: () => cy.get('#email-error').scrollIntoView(),
            selectProfession: () => cy.get('#industry'),
            inputEmail: () => cy.get('#s-email'),
            successMsg: () => cy.xpath("//div[@class='success-msg-subscribe-form']/div/h2"),
            buttonBusinessBuilding: () => cy.xpath("//button[@class='category-btn tab-business-building']"),
            buttonChipInsights: () => cy.xpath("//button[@class='category-btn tab-chip-insights']"),
            buttonConsumerInsights: () => cy.xpath("//button[@class='category-btn tab-consumer-insights']"),
            buttonExpertAdvice: () => cy.xpath("//button[@class='category-btn tab-expert-advice']"),
            buttonFinancialPlanning: () => cy.xpath("//button[@class='category-btn tab-financial-planning']"),
            buttonRetirementStrategies: () => cy.xpath("//button[@class='category-btn tab-retirement-strategies']"),
            categoryconsumerInsights: () => cy.xpath("//div[@class='banner-content']/a"),
            categoryRetirementStrategies: () => cy.xpath("//div[@class='banner-content']/a"),
            categoryExpertAdvice: () => cy.xpath("//div[@class='banner-content']/a"),
            categoryBusinessBuilding: () => cy.xpath("//div[@class='banner-content']/a"),
            categoryChipInsights: () => cy.xpath("//div[@class='banner-content']/a"),
            categoryFinancialPlanning: () => cy.xpath("//div[@class='banner-content']/a"),
            buttonReadMore: () => cy.xpath("(//div[@class='read-more-action']/a)[1]"),
            inputSearch: () => cy.get('#search-btn'),
            searchicon: () => cy.xpath("//div[@class=' icon']/img"),
            resultMsg: () => cy.xpath("//div[@class = 'row head_search']/div/h3").scrollIntoView()
        }
        
    }
}

export const insights = new InsightsPage()
