export class FinancialWellbeingScalePage {
    constructor () {
        this.elements = {
            buttonStartQuiz: () => cy.get('div.start-quiz-btn div a'),
            buttonNextStep1: () => cy.get('#fwb_step_1 div a.next'),
            buttonNextStep2: () => cy.get('#fwb_step_2 div a.next'),
            buttonNextStep3: () => cy.get('#fwb_step_3 div a.next'),
            buttonGetScore: () => cy.get('#get-score'),
            errMsgAge: () => cy.get('#age-error'),
            errMsgQues: (index) => cy.get(`#ques${index}-error`),
            errMsgEmail: () => cy.get('#email-error'),
            radioAgeYes: () => cy.xpath("//label[contains(text(),'Yes')]/preceding-sibling::input[1]"),
            quesOption: (ques, opt) => cy.get(`#ques${ques}opt${opt}`),
            inputEmail: () => cy.get('#email'),
            emailCheckbox: () => cy.get('p.email-check input'),
            resultText: () => cy.get('div.result-head h3 span')
        }
    }
}

export const financialWellbeingScale = new FinancialWellbeingScalePage()
