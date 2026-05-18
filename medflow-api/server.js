const express = require('express')
const cors    = require('cors')

const app = express()
app.use(cors())
app.use(express.json())

// Testa se os módulos carregam corretamente
try {
  const rotasAuth      = require('./routes/auth')
  const rotasPacientes = require('./routes/pacientes')
  const rotasAgenda    = require('./routes/agenda')

  app.use('/auth',      rotasAuth)
  app.use('/pacientes', rotasPacientes)
  app.use('/agenda',    rotasAgenda)

  console.log('✅ Rotas carregadas!')
} catch (erro) {
  console.error('❌ Erro ao carregar rotas:', erro.message)
  process.exit(1)
}

app.get('/', (req, res) => {
  res.json({ mensagem: 'MedFlow API funcionando!' })
})

const PORTA = 3000
app.listen(PORTA, () => {
  console.log(`✅ MedFlow API rodando em http://localhost:${PORTA}`)
})