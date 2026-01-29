import { solveCaptcha } from '../../../pages/commands/utils'
import * as insights from '../../../pages/commands/chip/Chipconseiller/insightsCommands'

describe('chipadvisor.ca - Insights', () => {
    let data

    before(() => {
        cy.clearLocalStorage()
        cy.clearCookies()
        cy.exec('del /q "cypress\\downloads\\*.*"', { log: true, failOnNonZeroExit: false })
        cy.exec('rm cypress/downloads/*', { log: true, failOnNonZeroExit: false })
        cy.fixture('testData/chip/Chipconseiller/insightsData').then((testData) => {
            data = testData
        })
    })
    beforeEach(() => {
        cy.visitUrl(Cypress.env('ChipconseillerCaUrl'))
    })

    it('Verify the validation for all blank fields and Submit in insights home page', () => {
        insights.clickMenuItemBlog()
        insights.clickSubscribe()
        insights.verifyErrMsgProfession(data.errMsgProf)
        insights.verifyErrMsgEmail(data.errMsgEmail)
        
    })

    it('Verify the Successful form validation in insights home page', () => {
        insights.clickMenuItemBlog()
        insights.enterProfession(data.selectProfessionMB)
        insights.enterEmail(data.email)
        insights.clickSubscribe()
        insights.verifySuccessMsg(data.successMsg)
        
    })

        it('Verify the Successful form validation in Expert Advice', () => {
        insights.clickMenuItemBlog()
        insights.clickExpertAdvice()
        insights.enterProfession(data.selectProfessionMB)
        insights.enterEmail(data.email)
        insights.clickSubscribe()
        insights.verifySuccessMsgCategory(data.successMsg)
    })

    
    it('Verify the Successful form validation in Retirement Stratergies', () => {
        insights.clickMenuItemBlog()
        insights.clickRetirementStrategies()
        insights.enterProfession(data.selectProfessionMB)
        insights.enterEmail(data.email)
        insights.clickSubscribe()
        insights.verifySuccessMsgCategory(data.successMsg)
    })

      
    it('Verify the Successful form validation in category page Expert Advice', () => {
        insights.clickMenuItemBlog()
        insights.clickExpertAdvice()
        insights.clickReadMore()
        insights.clickCategotyExpertAdvice()
        insights.enterEmail(data.email)
        insights.enterProfession(data.selectProfessionMB)
        insights.clickSubscribe()
        insights.verifySuccessMsgCategory(data.successMsg)
    })

    it('Verify the Successful form validation in category page Retirement Statergy', () => {
        insights.clickMenuItemBlog()
        insights.clickRetirementStrategies()
        insights.clickReadMore()
        insights.clickCategotyRetirementStratergies()
        insights.enterEmail(data.email)
        insights.enterProfession(data.selectProfessionMB)
        insights.clickSubscribe()
        insights.verifySuccessMsgCategory(data.successMsg)
    })

    it('Verify the Successful form validation in individual blog page', () => {
        insights.clickMenuItemBlog()
        insights.clickReadMore()
        insights.enterEmail(data.email)
        insights.enterProfession(data.selectProfessionMB)
        insights.clickSubscribe()
        insights.verifySuccessMsgCategory(data.successMsg)
    })

    it('Verify the Search Bar', () => {
        insights.clickMenuItemBlog()
        insights.clickReadMore()
        insights.enterSearch(data.search)
        insights.clickSearchIcon()
        //insights.verifyResultMsg(data.resultMsg)
        insights.enterSearch(data.SearchChip)
        insights.clickSearchIcon()
    })

    it('Verify the Search Bar with invalid keyword', () => {
        insights.clickMenuItemBlog()
        insights.clickReadMore()
        insights.enterSearch(data.invalidSearchKeyword)
        insights.clickSearchIcon()
        insights.enterSearch(data.SearchChip)
        insights.clickSearchIcon()
    })




   })
