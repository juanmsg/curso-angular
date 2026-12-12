describe('Lista de Destinos y Tracking Tags', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('muestra la sección de contadores de tracking tags y actualiza el contador al hacer clic', () => {
    cy.contains('Contadores de Tracking Tags (Redux)').should('be.visible');

    cy.contains('button', 'Resetear votos').click();

    cy.contains('reset-votos').should('be.visible');
  });
});
