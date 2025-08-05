describe('Admin Panel', () => {
  it('should not show admin if unauthorized', () => {
    cy.visit('/');
    cy.contains('Admin').should('not.exist');
  });
});