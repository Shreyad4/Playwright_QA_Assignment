exports.CheckoutPage = class CheckoutPage {

    constructor(page) {
        this.page = page
        this.checkout_button = page.getByRole('button', { name: 'Checkout' })
        this.firstname_textbox = page.getByRole('textbox', { name: 'First Name' })
        this.lastname_textbox = page.getByRole('textbox', { name: 'Last Name' })
        this.postalcode_textbox = page.getByRole('textbox', { name: 'Zip/Postal Code' })
        this.continue_button = page.getByRole('button', { name: 'Continue' })
        this.finish_button = page.getByRole('button', { name: 'Finish' })

    }

    async checkoutbutton() {
        await this.checkout_button.click()

    }

    async fillthedetails(firstname, lastname, postalcode) {
        await this.firstname_textbox.fill('firstname')
        await this.lastname_textbox.fill('lastname')
        await this.postalcode_textbox.fill('postalcode')
    }

    async continuebutton() {
        await this.continue_button.click()
    }

    async finishbutton() {
        await this.finish_button.click()

    }
}




