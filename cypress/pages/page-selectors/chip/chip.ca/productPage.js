export class ProductPage {
    constructor () {
        this.elements = {
            buttonFindMyProduct: () => cy.get('a.start_quiz'),
            buttonNextStep1: () => cy.get('#nextstep1'),
            errMsgAgeStep1: () => cy.get('#quizstep1 span.error'),
            errMsgAgeStep2: () => cy.get('#quizstep2 span.error'),
            errMsgAgeStep3: () => cy.get('#quizstep3 span.error'),
            inputRadio: (val) => cy.xpath(`//input[@type='radio' and contains(@value,'${val}')]`),
            buttonNextStep2: () => cy.get('#nextstep2'),
            buttonNextStep3: () => cy.get('#nextstep3'),
            buttonNextStep4: () => cy.get('#nextstep4'),
            finalErrMsg1: () => cy.get('div.result1 p').first(),
            finalErrMsg2: () => cy.get('div.result2 p').first(),
            errorSorry: () => cy.get('div.result1 p'),
            imgIncomeAdvantage: () => cy.get("div.productimg img[alt='Income Advantage']"),
            imgChipReverseMortgage: () => cy.get("div.productimg img[alt='CHIP Reverse Mortgage']"),
            imgChipMax: () => cy.get("div.productimg img[alt='CHIP Max']"),
            imgChipOpen: () => cy.get("div.productimg img[alt='CHIP Open']"),
            postalPreferNotToSay: () => cy.get("a[title='Prefer not to say']"),
            resultImg: () => cy.get('div.prodtc-result-image img'),
            inputPostal1: () => cy.get('#first1'),
            inputPostal2: () => cy.get('#first2'),
            inputPostal3: () => cy.get('#first3')
        }
    }
}

export const product = new ProductPage()
