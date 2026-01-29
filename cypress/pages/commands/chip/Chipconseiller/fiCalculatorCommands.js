import { fiCalculator } from '../../../page-selectors/chip/Chipconseiller/fiCalculatorPage'

export const clickMenuItemCalculator = () => {
    fiCalculator.elements.menuItemCalculator().click()
}

export const selectAge1 = (age) => {
    fiCalculator.elements.selectAge1().select(age)
}

export const selectAge2 = (age) => {
    fiCalculator.elements.selectAge2().select(age)
}

export const selectGender1 = (gender) => {
    fiCalculator.elements.selectGender1().select(gender)
}

export const selectGender2 = (gender) => {
    fiCalculator.elements.selectGender2().select(gender)
}

export const enterPostalCode = (postal) => {
    fiCalculator.elements.inputPostalCode().type(postal)
}

export const selectCity = (city) => {
    fiCalculator.elements.selectCity().select(city)
}

export const selectHomeType = (home) => {
    fiCalculator.elements.selectHomeType().select(home)
}

export const enterEstimatedHomeValue = (value) => {
    fiCalculator.elements.inputEstimatedHomeValue().type(value)
}

export const verifyErrorMsgAge1 = (msg) => {
    fiCalculator.elements.errorMsgAge1().should('be.visible').should('have.text', msg)
}

export const verifyErrorMsgGender1 = (msg) => {
    fiCalculator.elements.errorMsgGender1().should('be.visible').should('have.text', msg)
}

export const verifyErrorMsgEstimatedHomeValue = (msg) => {
    fiCalculator.elements.errorMsgEstimatedHomeValue().should('be.visible').should('have.text', msg)
}

export const verifyErrorMsgHomeType = (msg) => {
    fiCalculator.elements.errorMsgHomeType().should('be.visible').should('have.text', msg)
}

export const verifyErrorMsgPostalCode = (msg) => {
    fiCalculator.elements.errorMsgPostalCode().should('be.visible').should('have.text', msg)
}

export const verifyErrorMsgCity = (msg) => {
    fiCalculator.elements.errorMsgCity().should('be.visible').should('have.text', msg)
}

export const verifyErrorMsgMinHomeValue = (msg) => {
    fiCalculator.elements.errorMsgMinHomeValue().should('be.visible').should('have.text', msg)
}

export const verifyErrorMsgInvalidPostalCode = (msg) => {
    fiCalculator.elements.errorMsgInvalidPostalCode().should('be.visible').should('have.text', msg)
}

export const clickSeerates = () => {
    fiCalculator.elements.buttonSeerates().click()
}

export const verifyProductTableVisible = () => {
    fiCalculator.elements.productTableContent().should('have.css', 'display', 'table')
}

export const verifyChipReverseMortgageProduct = (status) => {
    if (status == 'enabled') {
        fiCalculator.elements.chipReverseMortgageLoanAmount().should('not.contain.text', 'S.O.')
    } else {
        fiCalculator.elements.chipReverseMortgageLoanAmount().should('have.text', 'S.O.')
        fiCalculator.elements.chipReverseMortgageLoanAmount().parent().should('have.class', 'inactive')
    }
}

export const verifyIncomeAdvantageProduct = (status) => {
    if (status == 'enabled') {
        fiCalculator.elements.incomeAdvantageLoanAmount().should('not.contain.text', 'S.O.')
    } else {
        fiCalculator.elements.incomeAdvantageLoanAmount().should('have.text', 'S.O.')
        fiCalculator.elements.incomeAdvantageLoanAmount().parent().should('have.class', 'inactive')
    }
}

export const verifychipMaxProduct = (status) => {
    if (status == 'enabled') {
        fiCalculator.elements.chipMaxLoanAmount().should('not.contain.text', 'S.O.')
    } else {
        fiCalculator.elements.chipMaxLoanAmount().should('have.text', 'S.O.')
        fiCalculator.elements.chipMaxLoanAmount().parent().should('have.class', 'inactive')
    }
}

export const verifychipOpenProduct = (status) => {
    if (status == 'enabled') {
        fiCalculator.elements.chipOpenLoanAmount().should('not.contain.text', 'S.O.')
    } else {
        fiCalculator.elements.chipOpenLoanAmount().should('have.text', 'S.O.')
        fiCalculator.elements.chipOpenLoanAmount().parent().should('have.class', 'inactive')
    }
}

export const selectChipRMVariableProduct = () => {
    fiCalculator.elements.chipRMVariableProduct().click()
}

export const clickDownloadQuote = () => {
    fiCalculator.elements.buttonDownloadQuote().click()
}

export const verifyDownloadedFile = (fileName) => {
    cy.wait(2000)

    cy.verifyDownload(fileName)
}

export const clickCreateAFinancialIllustration = () => {
    fiCalculator.elements.buttonCreateAFinancialIllustration().click()
}

export const verifySectionTitle = (title) => {
    fiCalculator.elements.FIsectionTitle().should('be.visible').should('have.text', title)
}

export const verifyEstmtdMortgageAmt = () => {
    fiCalculator.elements.inputEstmtdMortgageAmt().should('be.visible')
}

export const verifyEstmtdHomeValue = () => {
    fiCalculator.elements.inputEstmtdHomeValue().should('be.visible')
}

export const verifyInputInterestRate = () => {
    fiCalculator.elements.inputInterestRate().should('be.visible')
}

export const verifySelectTerm = () => {
    fiCalculator.elements.selectTerm().should('be.visible')
}

export const verifyYearsToDisplay = () => {
    fiCalculator.elements.inputYearsToDisplay().should('be.visible')
}

export const verifyHomeAppreciation = () => {
    fiCalculator.elements.inputHomeAppreciation().should('be.visible')
}

export const clickSeeFinancialSummary = () => {
    fiCalculator.elements.buttonSeeFinancialSummary().click()
}

export const clickViewDetailedTable = () => {
    fiCalculator.elements.buttonViewDetailedTable().click()
}

export const clickcloseViewDetailedTablePopUp = () => {
    fiCalculator.elements.closeViewDetailedTablePopUp().click()
}

export const clickChangeProductTerms = () => {
    fiCalculator.elements.buttonChangeProductTerms().click()
}

export const selectIncomeAdvantageProductFiveyrs = () => {
    fiCalculator.elements.incomeadvantageProductFiveyrs().click()
}

export const clickDownloadFinancialReport = () => {
    fiCalculator.elements.buttonDownloadFinancialReport().click()
}

export const verifyDownloadedFinancialReportFile = (fileName) => {
    cy.wait(2000)

    cy.verifyDownload(fileName)
}

export const clickDownloadCustomizeYourReport = () => {
    fiCalculator.elements.buttonCustomizeYourReport().click()
}

export const enterClientFirstName = (firstname) => {
    fiCalculator.elements.clientFirstName().type(firstname, {force: true})
}

export const enterClientLastName = (lastname) => {
    fiCalculator.elements.clientLastName().type(lastname)
}

export const enterAdvisorFirstName = (afirstname) => {
    fiCalculator.elements.advisorFirstName().type(afirstname)
}

export const enterAdvisorLastName = (alastname) => {
    fiCalculator.elements.advisorLastName().type(alastname)
}

export const enterAdvisorEmailAddress = (email) => {
    fiCalculator.elements.advisorEmailAddress().type(email)
}

export const enterAdvisorPhoneNumber = (alastname) => {
    fiCalculator.elements.advisorPhoneNumber().type(alastname)
}

export const clickDownloadReport = () => {
    fiCalculator.elements.buttonDownloadReport().click()
}

export const verifyCustomiseYourReportFile = (fileName) => {
    cy.wait(2000)

    cy.verifyDownload(fileName)
}

export const enterProfession = (data) => {
    fiCalculator.elements.selectProfession().select(data)
}

export const enterEmail = (data) => {
    fiCalculator.elements.inputEmail().type(data, {force: true})
}

export const verifySuccessMsg = (msg) => {
    fiCalculator.elements.successMsg().should('be.visible').should('have.text', msg)
}

export const clickSubscribe = () => {
    fiCalculator.elements.buttonSubscribe().click()
}

export const clickSignUpForUpdates = () => {
    fiCalculator.elements.buttonSignUpForUpdates().click()
}

export const clickClose = () => {
    fiCalculator.elements.buttonClose().click()
}

export const clickLetUsContactYou = () => {
    fiCalculator.elements.buttonLetUsContactYou().click()
}

export const enterProfessionExpert = (data) => {
    fiCalculator.elements.selectProfessionExpert().select(data)
}

export const enterFullNameExpert = (data) => {
    fiCalculator.elements.inputFullnameExpert().type(data)
}

export const enterPhoneExpert = (data) => {
    fiCalculator.elements.inputPhoneExpert().type(data, {force: true})
}

export const enterEmailAddressExpert = (data) => {
    fiCalculator.elements.inputEmailExpert().type(data)
}

export const enterPostalCodeExpert = (data) => {
    fiCalculator.elements.inputPostalCodeExpert().type(data)
}

export const verifyThankYouMsgExpert = (msg) => {
    fiCalculator.elements.thankyouMsgExpert().should('be.visible').should('contain.text', msg)
}

export const clickLetUsContactYouExpert = () => {
    fiCalculator.elements.buttonLetUsContactYouExpert().click()
}

export const clickCloseExpert = () => {
    fiCalculator.elements.buttonCloseExpert().click()
}