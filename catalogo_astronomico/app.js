const express = require('express');
const { engine } = require('express-handlebars');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Configuração do Handlebars
app.engine('handlebars', engine({
  defaultLayout: 'main'
}));
app.set('view engine', 'handlebars');
app.set('views', path.join(__dirname, 'views'));

// Arquivos estáticos da pasta public/
app.use(express.static(path.join(__dirname, 'public')));

// Array fixo de equipamentos astronômicos
const equipamentos = [
  {
    id: 1,
    equipamento: 'Telescópio Refletor 130mm',
    marca: 'Celestron',
    especificacao: 'Abertura de 130 mm e distância focal de 650 mm',
    aluno_responsavel: 'Murilo e Samuel'
  },
  {
    id: 2,
    equipamento: 'Ocular Plössl 25mm',
    marca: 'Svbony',
    especificacao: 'Distância focal de 25 mm, campo aparente de 52°',
    aluno_responsavel: 'Murilo e Samuel'
  },
  {
    id: 3,
    equipamento: 'Telescópio Refrator 80mm',
    marca: 'Sky-Watcher',
    especificacao: 'Abertura de 80 mm e distância focal de 400 mm',
    aluno_responsavel: 'Murilo e Samuel'
  },
  {
    id: 4,
    equipamento: 'Ocular Planetária 6mm',
    marca: 'Svbony',
    especificacao: 'Distância focal de 6 mm e ampliação elevada',
    aluno_responsavel: 'Murilo e Samuel'
  }
];

// Rota principal
app.get('/', (req, res) => {
  res.render('catalogo', { equipamentos });
});

app.listen(PORT, () => {
  console.log(`Servidor executando em http://localhost:${PORT}`);
});
