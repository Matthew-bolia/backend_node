const express = require('express')
const bodyParser = require('body-parser')
const sequelize = require('./src/db/sequelize')

const app = express()
const port = process.env.PORT || 3000


// Ceci est le MiddlWare qui peremt d'initialiser un Endpoint dans une reponse JSON
app
.use(bodyParser.json())

sequelize.initDb() 

//  Les routes pour les Endpoints
require('./src/routes/findAll')(app)
require('./src/routes/findByPK')(app)
require('./src/routes/createPokemon')(app)
require('./src/routes/updatePokemon')(app)
require('./src/routes/deletePokemon')(app)
require('./src/routes/login')(app)

// La gestion des erreurs 404
app.use(({res}) => {
    const message = 'Impossible de trouver la ressource demandée, utilisez un autre URL'
    res.status(404).json({message})
})


app.listen( port, () => console.log(`Le serveur démarre sur le port ${port}`))

    