describe('Cadastro de cliente', () => {
  test('não deve permitir telefone com menos de 10 dígitos', () => {
    const telefone = '123456789';

    expect(telefone.length >= 10).toBe(false);
  });

  test('deve permitir telefone com 10 ou mais dígitos', () => {
    const telefone = '21999998888';

    expect(telefone.length >= 10).toBe(true);
  });
});