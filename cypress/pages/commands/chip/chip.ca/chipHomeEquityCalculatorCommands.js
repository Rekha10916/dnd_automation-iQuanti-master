import { chipHomeEquityCalculator } from '../../../page-selectors/chip/chip.ca/chipHomeEquityCalculatorPage'

export const enterFirstName = (data) => {
    chipHomeEquityCalculator.elements.inputFirstName().type(data, { force: true })
}

export const enterLastName = (data) => {
    chipHomeEquityCalculator.elements.inputLastName().type(data, { force: true })
}

export const enterPhone = (data) => {
    chipHomeEquityCalculator.elements.inputPhone().type(data, { force: true })
}

export const enterEmail = (data) => {
    chipHomeEquityCalculator.elements.inputEmail().type(data, { force: true })
}

export const clickNext = () => {
    chipHomeEquityCalculator.elements.buttonNext().click({ force: true })
}

export const clickNextStep2 = () => {
    chipHomeEquityCalculator.elements.buttonNextStep2().click({ force: true })
}

export const clickGetResults = () => {
    chipHomeEquityCalculator.elements.buttonGetResults().click({ force: true })
}

export const clickGetStarted = () => {
    chipHomeEquityCalculator.elements.buttonGetStarted().click({ force: true })
}

export const clickGetSubmit = () => {
    chipHomeEquityCalculator.elements.buttonSubmit().click({ force: true })
}

export const clickStartOver = () => {
    chipHomeEquityCalculator.elements.buttonStartOver().click({ force: true })
}

export const verifyPopupError = (msg) => {
    chipHomeEquityCalculator.elements.errorPopUp().should('be.visible')
    chipHomeEquityCalculator.elements.errorPopupContent().should('contain', msg)
}

export const enterHomeValue = (data) => {
    chipHomeEquityCalculator.elements.inputHomeValue().type(data, { force: true })
}

export const enterReverseMortgageAmount = (data) => {
    chipHomeEquityCalculator.elements.inputReverseMortgageAmount().type(data, { force: true })
}

export const enterPostal = (data) => {
    chipHomeEquityCalculator.elements.inputPostal().type(data, { force: true })
}

export const selectCity = (data) => {
    chipHomeEquityCalculator.elements.cityDropdown().select(data, { force: true })
}

export const selectHomeType = (data) => {
    chipHomeEquityCalculator.elements.selectHomeType().select(data, { force: true })
}

export const selectAge = (data) => {
    chipHomeEquityCalculator.elements.selectAge().select(data, { force: true })
}

export const selectProduct = (data) => {
    chipHomeEquityCalculator.elements.selectProduct().select(data, { force: true })
}

export const selectGender = (data) => {
    chipHomeEquityCalculator.elements.selectGender().select(data, { force: true })
}

export const verifyResultsTable = () => {
    chipHomeEquityCalculator.elements.resultsTable().should('be.visible')
}

export const verifySuccessMsg = (msg) => {
    chipHomeEquityCalculator.elements.successMsg().should('be.visible').should('contain.text', msg)
}

export const waitForPopupClose = () => {
    chipHomeEquityCalculator.elements.errorPopUp().should('be.visible')
    chipHomeEquityCalculator.elements.errorPopUp().should('not.be.visible')
    cy.wait(2000)
}

export const hoverRMAmountTooltip = () => {
    chipHomeEquityCalculator.elements.rmAmountTooltip().trigger('mouseover')
}

export const clickRMCalculateNow = () => {
    chipHomeEquityCalculator.elements.buttonRMCalculateNow().click({ force: true })
}

export const selectAgeRM = (data) => {
    cy.enter(chipHomeEquityCalculator.elements.iframeRM).then(getBody => {
        chipHomeEquityCalculator.elements.selectAgeRM(getBody).select(data, { force: true })
    })
}

export const selectGenderRM = (data) => {
    cy.enter(chipHomeEquityCalculator.elements.iframeRM).then(getBody => {
        chipHomeEquityCalculator.elements.selectGenderRM(getBody).select(data, { force: true })
    })
}

export const enterPostalRM = (data) => {
    cy.enter(chipHomeEquityCalculator.elements.iframeRM).then(getBody => {
        chipHomeEquityCalculator.elements.inputPostalRM(getBody).type(data, { force: true })
    })
}

export const selectHomeTypeRM = (data) => {
    cy.enter(chipHomeEquityCalculator.elements.iframeRM).then(getBody => {
        chipHomeEquityCalculator.elements.selectHomeTypeRM(getBody).select(data, { force: true })
    })
}

export const selectCityRM = (data) => {
    cy.enter(chipHomeEquityCalculator.elements.iframeRM).then(getBody => {
        chipHomeEquityCalculator.elements.selectCityRM(getBody).select(data, { force: true })
    })
}

export const enterHomeValueRM = (data) => {
    cy.enter(chipHomeEquityCalculator.elements.iframeRM).then(getBody => {
        chipHomeEquityCalculator.elements.inputEstimatedHomeValueRM(getBody).type(data, { force: true })
    })
}

export const clickCalculateRM = () => {
    cy.enter(chipHomeEquityCalculator.elements.iframeRM).then(getBody => {
        chipHomeEquityCalculator.elements.buttonCalculateRM(getBody).click({ force: true })
    })
}

export const verifyResultRM = () => {
    cy.enter(chipHomeEquityCalculator.elements.iframeRM).then(getBody => {
        chipHomeEquityCalculator.elements.resultRM(getBody).should('be.visible').should('contain.text', '$')
    })
}

export const verifyReasonOption = (option, status) => {
    cy.enter(chipHomeEquityCalculator.elements.iframeProd).then(getBody => {
        if (status === 'visible') {
            chipHomeEquityCalculator.elements.divReasonOption(getBody, option).should('be.visible')
        }
        else {
            chipHomeEquityCalculator.elements.divReasonOption(getBody, option).should('not.be.visible')
        }
    })
}

export const closePopupRM = () => {
    chipHomeEquityCalculator.elements.closePopupRM().click({ force: true })
}

export const hoverProdTooltip = () => {
    chipHomeEquityCalculator.elements.prodTooltip().trigger('mouseover')
}

export const clickFindMyProductToolTip = () => {
    chipHomeEquityCalculator.elements.buttonFindMyProductTooltip().click({ force: true })
}

export const clickFindMyProduct = () => {
    cy.enter(chipHomeEquityCalculator.elements.iframeProd).then(getBody => {
        chipHomeEquityCalculator.elements.buttonFindMyProduct(getBody).click({ force: true })
    })
}

export const selectQuizRadio = (val) => {
    cy.enter(chipHomeEquityCalculator.elements.iframeProd).then(getBody => {
        chipHomeEquityCalculator.elements.quizRadio(getBody).check(val, { force: true })
    })
}

export const clickNextStepProd = () => {
    cy.enter(chipHomeEquityCalculator.elements.iframeProd).then(getBody => {
        chipHomeEquityCalculator.elements.buttonNextStep3Prod(getBody).click({ force: true })
    })
}

export const verifyResultProd = () => {
    cy.enter(chipHomeEquityCalculator.elements.iframeProd).then(getBody => {
        chipHomeEquityCalculator.elements.resultProd(getBody).should('be.visible')
    })
}

export const closePopupProd = () => {
    chipHomeEquityCalculator.elements.closePopupProd().click({ force: true })
}

export const waitForIframeLoadRM = () => {
    cy.frameLoaded(chipHomeEquityCalculator.elements.iframeRM)
}

export const waitForIframeLoadProd = () => {
    cy.frameLoaded(chipHomeEquityCalculator.elements.iframeProd)
}

export const calculateRM = () => {
    cy.enter(chipHomeEquityCalculator.elements.iframeRM).then(getBody => {
        getBody()
    })
}

export const verifyProductOptionChipRevMort = (status) => {
    if (status === 'visible') {
        chipHomeEquityCalculator.elements.productOptionChipRevMort().should('not.have.class', 'hidden')
    }
    else {
        chipHomeEquityCalculator.elements.productOptionChipRevMort().should('have.class', 'hidden')
    }
}

export const verifyProductOptionIncomeAdv = (status) => {
    if (status === 'visible') {
        chipHomeEquityCalculator.elements.productOptionIncomeAdv().should('not.have.class', 'hidden')
    }
    else {
        chipHomeEquityCalculator.elements.productOptionIncomeAdv().should('have.class', 'hidden')
    }
}

export const verifyProductOptionChipMax = (status) => {
    if (status === 'visible') {
        chipHomeEquityCalculator.elements.productOptionChipMax().should('not.have.class', 'hidden')
    }
    else {
        chipHomeEquityCalculator.elements.productOptionChipMax().should('have.class', 'hidden')
    }
}

export const verifyProductOptionChipOpen = (status) => {
    if (status === 'visible') {
        chipHomeEquityCalculator.elements.productOptionChipOpen().should('not.have.class', 'hidden')
    }
    else {
        chipHomeEquityCalculator.elements.productOptionChipOpen().should('have.class', 'hidden')
    }
}

export const verifyInitialAdvanceField = () => {
    chipHomeEquityCalculator.elements.inputInitialAdvance().should('be.visible')
}

export const verifyPlannedAdvanceField = () => {
    chipHomeEquityCalculator.elements.inputPlannedAdvances().should('be.visible')
}

export const closeErrPopup = () => {
    chipHomeEquityCalculator.elements.buttonClosePopup().click({ force: true })
}
