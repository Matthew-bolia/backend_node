const express = require('express')
const bodyParser = require('body-parser')

const requiredEnvironmentVariables = [
    'DB_NAME',
    'DB_USER',
    'DB_PASSWORD',
    'DB_HOST',
    'JWT_SECRET',
    'ADMIN_USERNAME',
    'ADMIN_PASSWORD'
]
const missingEnvironmentVariables = requiredEnvironmentVariables.filter(name => !process.env[name])

if (missingEnvironmentVariables.length > 0) {
    throw new Error(`Variables d'environnement manquantes : ${missingEnvironmentVariables.join(', ')}`)
}

const sequelize = require('./src/db/sequelize')

const app = express()
const port = process.env.PORT || 3000

app
.use(bodyParser.json())

app.get('/health', (req, res) => res.status(200).json({ status: 'ok' }))

require('./src/routes/findAll')(app)
require('./src/routes/findByPK')(app)
require('./src/routes/createPokemon')(app)
require('./src/routes/updatePokemon')(app)
require('./src/routes/deletePokemon')(app)
require('./src/routes/login')(app)

app.use((req, res) => {
    const message = 'Impossible de trouver la ressource demandée, utilisez un autre URL'
    res.status(404).json({message})
})

const start = async () => {
    try {
        await sequelize.initDb()
        app.listen(port, () => console.log(`Le serveur démarre sur le port ${port}`))
    } catch (error) {
        console.error('Échec de l’initialisation de l’API :', error)
        process.exitCode = 1
    }
}

start()

    