const { pokemon} = require('../db/sequelize')
const auth = require('../auth/auth')
const { ValidationError, UniqueConstraintError} = require('sequelize')

module.exports = (app) => {
    app.put('/api/pokemons/:id', auth, (req, res) => {
        const id = req.params.id
        pokemon.update(req.body, {
            where : {id: id}
        })
        .then(_ => {
          return pokemon.findByPk(id)
        .then(pokemon => {
                if(pokemon === null) {
                    const message = `Le pokemon n\'existe pas. Réessayer un autre identifiant`
                    res.status(400).json({ message, data: error })          
                }
                const message = `Le pokemon ${pokemon.name} a été modifier avec success`
                res.json({message, Data: pokemon})
            })
        })
        .catch(error => {
            if( error instanceof ValidationError) {
                res.status(404).json({ message: error.message, data: error})
            }
            if(error instanceof UniqueConstraintError) {
                return res.status(404).json({ message: error.message, data: error})
            }
            const message = `Le pokemon n'a pas pu être modifié ! Veuillez réessayer dans quelquels instants.`
            res.status(500).json({ message, data: error })
        })

    })
}