describe('Flujo completo Saucedemo', () => {

  beforeEach(() => {
    cy.visit('https://www.saucedemo.com/')
  })

  it('Login con credenciales válidas', () => {
    cy.get('[data-test="username"]').type('standard_user')
    cy.get('[data-test="password"]').type('secret_sauce')
    cy.get('[data-test="login-button"]').click()
    cy.url().should('include', '/inventory')
    cy.get('.title').should('contain', 'Products')
  })

  it('Login con credenciales inválidas', () => {
    cy.get('[data-test="username"]').type('standard_user')
    cy.get('[data-test="password"]').type('wrong_password')
    cy.get('[data-test="login-button"]').click()
    cy.get('[data-test="error"]').should('be.visible')
  })

  it('Agregar productos al carrito, checkout y confirmación', () => {
    // Login
    cy.get('[data-test="username"]').type('standard_user')
    cy.get('[data-test="password"]').type('secret_sauce')
    cy.get('[data-test="login-button"]').click()

    // Agregar 2 productos
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()
    cy.get('[data-test="add-to-cart-sauce-labs-bike-light"]').click()

    // Ir al carrito
    cy.get('.shopping_cart_link').click()
    cy.url().should('include', '/cart')
    cy.get('.cart_item').should('have.length', 2)

    // Checkout
    cy.get('[data-test="checkout"]').click()
    cy.get('[data-test="firstName"]').type('Ramiro')
    cy.get('[data-test="lastName"]').type('Yat')
    cy.get('[data-test="postalCode"]').type('16001')
    cy.get('[data-test="continue"]').click()

    // Confirmar compra
    cy.get('[data-test="finish"]').click()
    cy.get('.complete-header').should('contain', 'Thank you for your order!')
  })

})