import * as usq from '../../../pages/commands/chip/chip.ca/UnscammableQuizCommand'

describe('chip.ca - Unscammable Quiz', () => {
    let data

    before(() => {
        cy.clearLocalStorage()
        cy.clearCookies()
        cy.exec('del /q "cypress\\downloads\\*.*"', { log: true, failOnNonZeroExit: false })
        cy.exec('rm cypress/downloads/*', { log: true, failOnNonZeroExit: false })
        cy.fixture('testData/chip/chip.ca/UnscammableQuizData').then((testData) => {
            data = testData
        })
    })

       it('Verify the successful Quiz form submission', () => {
        cy.visitUrl(`${Cypress.env('chipCaUrl')}fraud-prevention-quiz-unscammable/`)
        usq.SelectQuestion1()
        usq.clickNextStep1()
        usq.SelectQuestion2()
        usq.clickNextStep2()
        usq.SelectQuestion3()
        usq.clickNextStep3()
        usq.SelectQuestion4()
        usq.clickNextStep4()
        usq.SelectQuestion5()
        usq.clickNextStep5()
        usq.SelectQuestion6()
        usq.clickNextStep6()
        usq.SelectQuestion7()
        usq.clickSubmitStep7()
        usq.clickRetakeQuiz()
     //   fws.selectRadioAgeYes()
     //   fws.selectOptionForQues('1', '5')
     //   fws.selectOptionForQues('2', '5')
     //   fws.selectOptionForQues('3', '5')
     //   fws.selectOptionForQues('4', '5')
     //   fws.clickNextStep1()
     //   fws.selectOptionForQues('5', '5')
     //   fws.selectOptionForQues('6', '5')
     //   fws.selectOptionForQues('7', '5')
     //   fws.selectOptionForQues('8', '5')
     //   fws.clickNextStep2()
     //   fws.selectOptionForQues('9', '5')
     //   fws.selectOptionForQues('10', '5')
     //   fws.selectOptionForQues('11', '5')
     //   fws.selectOptionForQues('12', '5')
     //   fws.clickNextStep3()
     //   fws.selectOptionForQues('13', '5')
     //   fws.enterEmail(data.email)
     //   fws.selectEmailCheckbox()
     //   fws.clickGetScore()
     //   fws.verifyResult(data.resultExcellent)
    })
    
})
