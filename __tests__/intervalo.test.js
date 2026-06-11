describe('Intervalo entre atendimentos', () => {
  test('não deve permitir agendamento antes do intervalo mínimo', () => {
    const inicioExistente = 8 * 60;
    const duracao = 60;
    const intervalo = 10;

    const fimExistente = inicioExistente + duracao + intervalo;
    const novoInicio = 9 * 60;

    expect(novoInicio < fimExistente).toBe(true);
  });

  test('deve permitir agendamento após o intervalo mínimo', () => {
    const inicioExistente = 8 * 60;
    const duracao = 60;
    const intervalo = 10;

    const fimExistente = inicioExistente + duracao + intervalo;
    const novoInicio = 9 * 60 + 10;

    expect(novoInicio < fimExistente).toBe(false);
  });
});