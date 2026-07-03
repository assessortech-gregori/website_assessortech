// Página Projetos — dados dos demos (embeds Power BI).

const PROJETOS = [
  {
    num: '01',
    categoria: 'Indicadores',
    titulo: 'Contábil & Orçamento',
    descricao: 'Acompanhamento orçado vs. realizado por centro de custo, análise vertical e horizontal do DRE, e indicadores contábeis com benchmarks setoriais.',
    metricas: ['DRE comparativa', 'Variações orçadas', 'Margens por linha', 'Liquidez & solvência'],
    embedKey: 'eyJrIjoiM2QxYTk3OWUtMjAwZS00MzQ1LWJlOGYtYzc2ZmNjN2VlMGQ3IiwidCI6IjM3YWM2ZDUwLWJlM2YtNGQ3Yy1iMTYyLTUxMDAwMGUwMzljNiJ9'
  },
  {
    num: '02',
    categoria: 'Indicadores',
    titulo: 'Recursos Humanos',
    descricao: 'Headcount, turnover, absenteísmo, horas extras e folha por área. Recortes por liderança, faixa salarial e tempo de casa.',
    metricas: ['Turnover & retenção', 'Folha por área', 'Absenteísmo', 'Curva salarial'],
    embedKey: 'eyJrIjoiODk3MGM0NGUtZTM2My00MjJmLWIxZTktMGIwY2I3NjA2NzkyIiwidCI6IjM3YWM2ZDUwLWJlM2YtNGQ3Yy1iMTYyLTUxMDAwMGUwMzljNiJ9'
  },
  {
    num: '03',
    categoria: 'Indicadores',
    titulo: 'Gestão Comercial',
    descricao: 'Funil de vendas, ranking de vendedores, mix de produtos e elasticidade de preço. Visão por região, canal e ciclo de compra.',
    metricas: ['Funil & conversão', 'Ranking vendedores', 'Mix de produtos', 'Sazonalidade'],
    embedKey: 'eyJrIjoiODc1ZDdhOWEtNDRkZC00NzhjLWJmZDctYjE2ZGY5Y2VlNDk1IiwidCI6IjM3YWM2ZDUwLWJlM2YtNGQ3Yy1iMTYyLTUxMDAwMGUwMzljNiJ9'
  },
  {
    num: '04',
    categoria: 'Indicadores',
    titulo: 'Suprimentos & Estoques',
    descricao: 'Giro, cobertura, ruptura e curva ABC. Sugestão de compra cruzando consumo histórico com lead-time real do fornecedor.',
    metricas: ['Curva ABC', 'Giro & cobertura', 'Ruptura', 'Lead-time'],
    embedKey: 'eyJrIjoiNDhmZWMxMzYtOGU3Ni00YjkyLWExNTAtY2I5YWNiZmVmOTU2IiwidCI6IjM3YWM2ZDUwLWJlM2YtNGQ3Yy1iMTYyLTUxMDAwMGUwMzljNiJ9'
  },
  {
    num: '05',
    categoria: 'Simuladores',
    titulo: 'Ponto de Equilíbrio',
    descricao: 'Simulador interativo de break-even por linha de produto. Ajuste custos fixos, variáveis e preço médio e veja o ponto em que a operação se paga.',
    metricas: ['Custos fixos vs. variáveis', 'Margem de contribuição', 'Break-even por linha'],
    embedKey: 'eyJrIjoiYmFkNDlhNWUtNjJjYy00NDZkLWIzYzgtOGRiMDkyOTkwOTlkIiwidCI6IjM3YWM2ZDUwLWJlM2YtNGQ3Yy1iMTYyLTUxMDAwMGUwMzljNiJ9'
  },
  {
    num: '06',
    categoria: 'Simuladores',
    titulo: 'Preço de Venda',
    descricao: 'Forma o preço de venda partindo do custo, com impostos, comissões, frete e margem desejada. Compara cenários lado a lado.',
    metricas: ['Markup', 'Composição tributária', 'Cenários A/B'],
    embedKey: 'eyJrIjoiMWQ1MTYyOGUtM2Y5OS00YjQ3LTg0MjgtN2Y0ZjBhOWUzM2Y5IiwidCI6IjM3YWM2ZDUwLWJlM2YtNGQ3Yy1iMTYyLTUxMDAwMGUwMzljNiJ9'
  },
  {
    num: '07',
    categoria: 'Pesquisas',
    titulo: 'IBGE & Dados Públicos',
    descricao: 'Painel exploratório com séries econômicas, demográficas e setoriais do IBGE e demais fontes públicas. Útil para contextualizar plano de negócio.',
    metricas: ['Séries IBGE', 'PIB por setor', 'Demografia', 'Mercado de trabalho'],
    embedKey: 'eyJrIjoiYzZhMzVkZjYtYjliMy00ZTE1LTlkYTUtMjFiYWM0NWQ4Njk0IiwidCI6IjM3YWM2ZDUwLWJlM2YtNGQ3Yy1iMTYyLTUxMDAwMGUwMzljNiJ9'
  }
];

window.PROJETOS = PROJETOS;
