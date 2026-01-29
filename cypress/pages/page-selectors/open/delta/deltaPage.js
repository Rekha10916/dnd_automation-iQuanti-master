export class DeltaPage {
    constructor () {
        this.elements = {
            linkReadMore: () => cy.get('#read-md'),
            readMoreSection: () => cy.get('div.Apply_datails_wrap'),
            personalCardsLabel: () => cy.get('div.switchTab.PersonalSwitch'),
            businessCardsLabel: () => cy.get('div.switchTab.BusinessSwitch'),
            switchCardButton: () => cy.get('#CompareCheckBox'),
            tooltipIcon: (msg) => cy.xpath(`//p[contains(text(), '${msg}')]/a[@class='tooltipicon']`),
            tooltipContent: () => cy.get('div.tooltip.fade.bs-tooltip-right.show div h3'),
            faqFirstButton: () => cy.get('#headingBOne button'),
            faqFirstSection: () => cy.get('#collapseBOne'),
            discoverSection: () => cy.get('section.Discover'),
            discoverMoreBlog: () => cy.get('a.discoverModule').first(),
            bannerPersonal: (card) => cy.get(`#banner_${card}`),
            bannerBusiness: (card) => cy.get(`#banner_b_${card}`),
            radioQuizChoiceBusiness: (opt) => cy.xpath(`//div[contains(@id, 'businessCardQ')]//input[@type='radio' and following-sibling::span[div[contains(text(), "${opt}")]]] | //div[contains(@id, 'businessCardQ')]//input[@type='radio' and following-sibling::span[contains(text(), "${opt}")]]`),
            radioQuizChoicePersonal: (opt) => cy.xpath(`//div[contains(@id, 'personalCardQ')]//input[@type='radio' and following-sibling::span[contains(text(), "${opt}")]]`),
            quizOptionPersonal: () => cy.get('#PQ1-O1 span'),
            // radioQuizChoiceSpan: (opt) => cy.xpath(`//input[@type='radio']/following-sibling::span[contains(text(), '${opt}')]`),
            quizAnswerImage: (opt) => cy.get(`img.answrImg[alt='${opt}']`),
            cardTabPersonal: (card) => cy.get(`div.Tab_items.P${card}`),
            cardTabBusiness: (card) => cy.get(`div.Tab_items.B_${card}`),
            cardTabDetailsPersonal: (card) => cy.get(`div.tabdetails.P${card}`),
            cardTabDetailsBusiness: (card) => cy.get(`div.tabdetails.B_${card}`),
            compareAllPersonal: (card) => cy.get(`div.CompareHeaditems.P${card}`),
            compareAllBusiness: (card) => cy.get(`div.CompareHeaditems.B_${card}`)
        }
    }
}

export const delta = new DeltaPage()
