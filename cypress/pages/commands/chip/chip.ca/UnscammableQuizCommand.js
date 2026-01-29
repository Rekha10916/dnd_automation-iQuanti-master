import { UnscammableQuiz } from '../../../page-selectors/chip/chip.ca/UnscammableQuizPage'

export const SelectQuestion1 = () => {
    UnscammableQuiz.elements.question1().check({force: true})
}

export const clickNextStep1 = () => {
    UnscammableQuiz.elements.buttonNextStep1().click({ force: true })
}

export const SelectQuestion2 = () => {
    UnscammableQuiz.elements.question2().check({force: true})
}

export const clickNextStep2 = () => {
    UnscammableQuiz.elements.buttonNextStep2().click({ force: true })
}

export const SelectQuestion3 = () => {
    UnscammableQuiz.elements.question3().check({force: true}).wait(4000)
}

export const clickNextStep3 = () => {
    UnscammableQuiz.elements.buttonNextStep3().click({ force: true })
}

export const SelectQuestion4 = () => {
    UnscammableQuiz.elements.question4().check({force: true})
}

export const clickNextStep4 = () => {
    UnscammableQuiz.elements.buttonNextStep4().click({ force: true })
}

export const SelectQuestion5 = () => {
    UnscammableQuiz.elements.question5().check(['2','4'], {force: true})
}

export const clickNextStep5 = () => {
    UnscammableQuiz.elements.buttonNextStep5().click({ force: true })
}

export const SelectQuestion6 = () => {
    UnscammableQuiz.elements.question6().check({force: true})
}

export const clickNextStep6 = () => {
    UnscammableQuiz.elements.buttonNextStep6().click({ force: true })
}

export const SelectQuestion7 = () => {
    UnscammableQuiz.elements.question7().check({force: true})
}

export const clickSubmitStep7 = () => {
    UnscammableQuiz.elements.buttonSubmitStep7().click({ force: true })
}

export const clickRetakeQuiz = () => {
    UnscammableQuiz.elements.buttonRetakeQuiz().click({ force: true })
}

//export const verifyScore = (score) => {
//    UnscammableQuiz.elements.scorePercentage().should('be.visible').should('contain.text', score)
//}
