export class UnscammableQuizPage {
    constructor () {
        this.elements = {
            question1: () => cy.get('#flexRadioquestion1opt5'),
            buttonNextStep1: () => cy.get('#raq_next'),
            question2: () => cy.get('#flexRadioquestion2opt1'),
            buttonNextStep2: () => cy.get('#raq_next'),
            question3: () => cy.get('#flexRadioquestion3opt4'),
            buttonNextStep3: () => cy.get('#raq_next'),
            question4: () => cy.get('#flexRadioquestion4opt5'),
            buttonNextStep4: () => cy.get('#raq_next'),
            question5: () => cy.get('[type = "checkbox"]'),
            buttonNextStep5: () => cy.get('#raq_next'),
            question6: () => cy.get('#flexRadioquestion6opt4'),
            buttonNextStep6: () => cy.get('#raq_next'),
            question7: () => cy.get('#flexRadioquestion7opt2'),
            buttonSubmitStep7: () => cy.get('#submit_btn'),
            buttonRetakeQuiz: () => cy.xpath("//div[@class = 'retake-quiz']/a[contains(text(),'Retake Quiz')]"),
            //scorePercentage: () => cy.xpath("//div[@class="right"]/h3"),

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

export const UnscammableQuiz = new UnscammableQuizPage()
