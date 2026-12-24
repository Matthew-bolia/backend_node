const { pokemon } = require('../db/sequelize')
const auth = require('../auth/auth')
const { ValidationError, UniqueConstraintError} = require('sequelize')

module.exports = (app) => {
    app.post('/api/pokemons/', auth, (req, res) => {
        pokemon.create(req.body)
        .then(pokemons => {
            const message = `Le pokemon ${req.body.name} a été ajouté dans la base de données`
            res.json({message, Data: pokemons})
        })
         .catch(error => {
           if(error instanceof ValidationError) {
               return res.status(404).json({ message: error.message, data: error })
            }
            if(error instanceof UniqueConstraintError) {
                return res.status(400).json({ message: error.message, data: error})
            }
           console.error(error)
            const message = `Le pokemon n'a pas pu être ajouté ! Veuillez réessayer dans quelques instants`
           res.status(500).json({message, data: error})
         })
    })
}