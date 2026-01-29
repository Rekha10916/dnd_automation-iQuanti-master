import { expect } from 'chai'

import { delta } from '../../../page-selectors/open/delta/deltaPage'

export const clickReadMore = () => {
    delta.elements.linkReadMore().click({ force: true })
}

export const verifyReadMoreSectionVisibility = (status) => {
    delta.elements.readMoreSection().should(`be.${status}`)
}

export const verifyPersonalCardsStatus = (status) => {
    if (status === 'active') {
        delta.elements.personalCardsLabel().should('have.class', 'active')
    }
    else {
        delta.elements.personalCardsLabel().should('not.have.class', 'active')
    }
}

export const verifyBusinessCardsStatus = (status) => {
    if (status === 'active') {
        delta.elements.businessCardsLabel().should('have.class', 'active')
    }
    else {
        delta.elements.businessCardsLabel().should('not.have.class', 'active')
    }
}

export const switchCardsPersonalToBusiness = () => {
    delta.elements.switchCardButton().check({ force: true })
}

export const switchCardsBusinessToPersonal = () => {
    delta.elements.switchCardButton().uncheck({ force: true })
}

export const verifyTooltipVisible = (msg) => {
    delta.elements.tooltipIcon(msg).trigger('mouseover', { force: true })
    delta.elements.tooltipContent().should('be.visible').should('contain.text', msg)
}

export const clickFaqFirstButton = () => {
    delta.elements.faqFirstButton().click({ force: true })
}

export const verifyFaqSectionVisibility = (status) => {
    if (status === 'visible') {
        delta.elements.faqFirstSection().should('have.class', 'show')
    }
    else {
        delta.elements.faqFirstSection().should('not.have.class', 'show')
    }
}

export const verifyDiscoverMoreSectionVisible = () => {
    delta.elements.discoverSection().should('be.visible')
}

export const clickDiscoverMoreBlog = () => {
    delta.elements.discoverMoreBlog().click({ force: true })
}

export const verifyBlogOpened = () => {
    cy.url().then($initialUrl => {
        delta.elements.discoverMoreBlog()
            .should('be.visible')
            .then(($a) => {
                // expect($a).to.have.attr('target', '_blank')
                // update attr to open in same tab
                $a.attr('target', '_self')
            })
            .click({ force: true })
        cy.url().then($finalUrl => {
            expect($initialUrl).not.to.equal($finalUrl)
        })
    })
}

export const verifyBannerPersonalVisibility = (card, status) => {
    if (status === 'visible') {
        delta.elements.bannerPersonal(card).should('be.visible')
    }
    else {
        delta.elements.bannerPersonal(card).should('not.be.visible')
    }
}

export const verifyBannerBusinessVisibility = (card, status) => {
    if (status === 'visible') {
        delta.elements.bannerBusiness(card).should('be.visible')
    }
    else {
        delta.elements.bannerBusiness(card).should('not.be.visible')
    }
}

export const selectQuizOptionPersonal = (opt) => {
    delta.elements.radioQuizChoicePersonal(opt).check({ force: true })
    // delta.elements.radioQuizChoiceSpan(opt).click({ force: true })
}

export const selectQuizOptionBusiness = (opt) => {
    delta.elements.radioQuizChoiceBusiness(opt).check({ force: true })
    // delta.elements.radioQuizChoiceSpan(opt).click({ force: true })
}

export const verifyQuizAnswerImage = (opt) => {
    delta.elements.quizAnswerImage(opt).should('be.visible')
}

export const verifyCardTabPersonalVisibility = (card, status) => {
    let cardFormatted = card.charAt(0).toUpperCase() + card.slice(1)

    if (cardFormatted === 'Plat') {
        cardFormatted = 'Platinum'
    }

    if (status === 'visible') {
        delta.elements.cardTabPersonal(cardFormatted).should('have.class', 'CurrentClass')
    }
    else {
        delta.elements.cardTabPersonal(cardFormatted).should('not.have.class', 'CurrentClass')
    }
}

export const verifyCardTabBusinessVisibility = (card, status) => {
    let cardFormatted = card.charAt(0).toUpperCase() + card.slice(1)

    if (cardFormatted === 'Plat') {
        cardFormatted = 'Platinum'
    }

    if (status === 'visible') {
        delta.elements.cardTabBusiness(cardFormatted).should('have.class', 'CurrentClass')
    }
    else {
        delta.elements.cardTabBusiness(cardFormatted).should('not.have.class', 'CurrentClass')
    }
}

export const verifyCardTabDetailsPersonalVisibility = (card, status) => {
    let cardFormatted = card.charAt(0).toUpperCase() + card.slice(1)

    if (cardFormatted === 'Plat') {
        cardFormatted = 'Platinum'
    }

    if (status === 'visible') {
        delta.elements.cardTabDetailsPersonal(cardFormatted).should('have.class', 'CurrentClass')
    }
    else {
        delta.elements.cardTabDetailsPersonal(cardFormatted).should('not.have.class', 'CurrentClass')
    }
}

export const verifyCardTabDetailsBusinessVisibility = (card, status) => {
    let cardFormatted = card.charAt(0).toUpperCase() + card.slice(1)

    if (cardFormatted === 'Plat') {
        cardFormatted = 'Platinum'
    }

    if (status === 'visible') {
        delta.elements.cardTabDetailsBusiness(cardFormatted).should('have.class', 'CurrentClass')
    }
    else {
        delta.elements.cardTabDetailsBusiness(cardFormatted).should('not.have.class', 'CurrentClass')
    }
}

export const verifyCompareAllDefaultCardPersonal = (card, status) => {
    let cardFormatted = card.charAt(0).toUpperCase() + card.slice(1)

    if (cardFormatted === 'Plat') {
        cardFormatted = 'Platinum'
    }

    if (status === 'visible') {
        delta.elements.compareAllPersonal(cardFormatted).should('have.class', 'CurrentClass')
    }
    else {
        delta.elements.compareAllPersonal(cardFormatted).should('not.have.class', 'CurrentClass')
    }
}

export const verifyCompareAllDefaultCardBusiness = (card, status) => {
    let cardFormatted = card.charAt(0).toUpperCase() + card.slice(1)

    if (cardFormatted === 'Plat') {
        cardFormatted = 'Platinum'
    }

    if (status === 'visible') {
        delta.elements.compareAllBusiness(cardFormatted).should('have.class', 'CurrentClass')
    }
    else {
        delta.elements.compareAllBusiness(cardFormatted).should('not.have.class', 'CurrentClass')
    }
}

export const clickQuizOptionPersonal = () => {
    delta.elements.quizOptionPersonal().click({ force: true })
}
