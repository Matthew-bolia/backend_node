 const { pokemon } = require('../db/sequelize')
 const auth = require('../auth/auth')


 module.exports = (app) => {
    app.delete('/api/pokemons/:id', auth, (req, res) => {
        pokemon.findByPk(req.params.id)
        .then(pokemon => {
            if(pokemon === null) {
                const message = 'Le pokemon demandé n\'existe pas. Veuillez utiliser un autre identifiant'
                res.status(404).json({ message, data: error })
            }
            const pokemonDelete = pokemon;
            return pokemon.destroy({
                where: {id : pokemon.id}
            })
            .then(_ => {
                const message = `Vous avez supprimé le pokemon ${pokemon.name} avec success`
                res.json({message, Data: pokemonDelete})
            })
        })
        .catch(error => {
            const message = `Impossible de supprimer le pokemon ! Veuillez réessayer ultérierment.`
            res.status(500).json({ message, data: error})
        })
    })
 }