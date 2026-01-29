let pollCounter = 1

export const pollResponse = (apiKey, id) => {
    cy.request({
        method: 'GET',
        url: `http://2captcha.com/res.php?key=${apiKey}&action=get&id=${id}`
    }).then((resp) => {
        console.log(resp.body)
        cy.log(resp.body)
        if (resp.body.includes('CAPCHA_NOT_READY') && pollCounter < 25) {
            cy.wait(5000)
            pollCounter += 1
            pollResponse(apiKey, id)
        }
        else if (pollCounter < 25) {
            let respCode = resp.body.split('|')[1]

            respCode = respCode.trim()
            cy.get('textarea.g-recaptcha-response').invoke('html', respCode)
        }
        else {
            throw new Error('2captcha failed to resolve captcha. Please try again.')
        }
    })
}

export const solveCaptcha = (loc) => {
    const apiKey = Cypress.env('2captchaApiKey')

    cy.url().then((url) => {
        cy.get(loc).invoke('attr', 'data-sitekey').then((dataSiteKey) => {
            cy.request({
                method: 'GET',
                url: `http://2captcha.com/in.php?key=${apiKey}&method=userrecaptcha&googlekey=${dataSiteKey}&pageurl=${url}`
            }).then((response) => {
                expect(response.body).to.contain('|')
                let id = response.body.split('|')[1]

                id = id.trim()
                cy.wait(15000)
                pollCounter = 1
                pollResponse(apiKey, id)
            })
        })
    })
}
