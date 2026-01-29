/* eslint-disable @typescript-eslint/explicit-function-return-type */
/* eslint-disable @typescript-eslint/explicit-module-boundary-types */
import { insights } from '../../../page-selectors/chip/chipadvisor.ca/insightsPage'

export const clickMenuItemBlog = () => {
    insights.elements.menuItemBlog().click({force: true})
}

export const clickSubscribe = () => {
    insights.elements.buttonSubscribe().click()
}

export const verifyErrMsgProfession = (msg) => {
    insights.elements.errMsgProfession().should('be.visible').should('have.text', msg)
}

export const verifyErrMsgEmail = (msg) => {
    insights.elements.errMsgEmail().should('be.visible').should('have.text', msg)
}

export const verifyErrMsgCaptcha = (msg) => {
    insights.elements.errMsgCaptcha().should('be.visible').should('have.text', msg)
}

export const enterProfession = (data) => {
    insights.elements.selectProfession().select(data)
}

export const enterEmail = (data) => {
    insights.elements.inputEmail().type(data, {force: true})
}

export const verifySuccessMsg = (msg) => {
    insights.elements.successMsg().should('be.visible').should('have.text', msg)
}

export const verifySuccessMsgCategory = (msg) => {
    insights.elements.successMsg().should('have.css', 'display', 'block').should('have.text', msg)
}

export const clickBusinessBuilding = () => {
    insights.elements.buttonBusinessBuilding().click()
}

export const clickChipInsights = () => {
    insights.elements.buttonChipInsights().click()
}

export const clickConsumerInsights = () => {
    insights.elements.buttonConsumerInsights().click()
}

export const clickExpertAdvice = () => {
    insights.elements.buttonExpertAdvice().click()
}

export const clickFinancialPlanning = () => {
    insights.elements.buttonFinancialPlanning().click()
}

export const clickRetirementStrategies = () => {
    insights.elements.buttonRetirementStrategies().click()
}

export const clickCategotyConsumerInsights = () => {
    insights.elements.categoryconsumerInsights().click()
}

export const clickCategotyExpertAdvice = () => {
    insights.elements.categoryExpertAdvice().click()
}

export const clickCategotyRetirementStratergies = () => {
    insights.elements.categoryRetirementStrategies().click()
}

export const clickReadMore = () => {
    insights.elements.buttonReadMore().click()
}

export const clickCategotyBusinessBuilding = () => {
    insights.elements.categoryBusinessBuilding().click()
}

export const clickCategotyChipInsights = () => {
    insights.elements.categoryChipInsights().click()
}

export const clickCategoryFinancialPlanning = () => {
    insights.elements.categoryFinancialPlanning().click()
}

export const enterSearch = (data) => {
    insights.elements.inputSearch().type(data)
}

export const clickSearchIcon = () => {
    insights.elements.searchicon().click()
}

export const verifyResultMsg = (msg) => {
    insights.elements.resultMsg().should('be.visible').should('have.text', msg)
}