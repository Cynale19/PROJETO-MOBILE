export const servicos = [
  {
    id: '1',
    nome: 'Podoprofilaxia',
    preco: 'R$ 100,00',
    duracao: '1h30min',
    duracaoMinutos: 90,
    descricao: 'Limpeza e cuidados preventivos dos pés, removendo calosidades, excesso de cutículas e promovendo saúde e bem-estar.',

    imagem: require('../assets/Podo.jpg'),
  },

  {
    id: '2',
    nome: 'Plástica dos Pés',
    preco: 'R$ 100,00',
    duracao: '2 horas',
    duracaoMinutos: 120,
    descricao:'Tratamento estético para renovação da pele dos pés, proporcionando hidratação profunda, maciez e aparência saudável.',
    imagem: require('../assets/Plastica.jpg'),
  },

  {
    id: '3',
    nome: 'Esmaltação Semipermanente',
    preco: 'R$ 50,00',
    duracao: '2 horas',
    duracaoMinutos: 120,
    descricao: 'Aplicação de esmaltação com maior durabilidade, brilho intenso e acabamento impecável por muito mais tempo.',
    imagem: require('../assets/Esmatacao.jpg'),
  },

  {
    id: '4',
    nome: 'Massoterapia com Pedras Quentes',
    preco: 'R$ 80,00',
    duracao: '1 hora',
    duracaoMinutos: 60,
    descricao: 'Técnica relaxante que utiliza pedras aquecidas para aliviar tensões musculares, melhorar a circulação e proporcionar bem-estar.',
    imagem: require('../assets/Masso.jpg'),
  },

  {
    id: '5',
    nome: 'Peeling Ungueal',
    preco: 'R$ 150,00',
    duracao: '2h30min',
    duracaoMinutos: 150,
    descricao: 'Procedimento que promove a renovação da superfície das unhas, auxiliando na recuperação da aparência saudável e uniforme.',
    imagem: require('../assets/Peeling.jpg'),
  },

];

export const gerarDatasDisponiveis = () => {
  const datas = [];

  let contador = 0;

  while (datas.length < 15) {
    const data = new Date();

    data.setDate(data.getDate() + contador);

    const diaSemana = data.getDay();

    if (diaSemana !== 0) {
      const dia = String(data.getDate()).padStart(2, '0');
      const mes = String(data.getMonth() + 1).padStart(2, '0');
      const ano = data.getFullYear();
      datas.push(`${dia}/${mes}/${ano}`);
    }

    contador++;
  }
  
  return datas;
};

export const gerarHorariosPorServico = () => {
  const horarios = [];

  const inicioExpediente = 7 * 60;
  const fimExpediente = 19 * 60;

  const inicioAlmoco = 12 * 60;
  const fimAlmoco = 13 * 60;

  const intervaloGrade = 30;

  for (
    let minutos = inicioExpediente;
    minutos < fimExpediente;
    minutos += intervaloGrade
  ) {
    if (minutos >= inicioAlmoco && minutos < fimAlmoco) {
      continue;
    }

    const hora = Math.floor(minutos / 60);
    const minuto = minutos % 60;

    const horaFormatada = String(hora).padStart(2, '0');
    const minutoFormatado = String(minuto).padStart(2, '0');

    horarios.push(`${horaFormatada}:${minutoFormatado}`);
  }

  return horarios;
};