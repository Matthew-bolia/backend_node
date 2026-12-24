const { pokemon } = require('../db/sequelize')
const auth = require('../auth/auth')

module.exports = (app) => {
    app.get('/api/pokemons/:id', auth, (req, res) => {
        pokemon.findByPk(req.params.id)
        .then(pokemons => {
            if(pokemon === null) {
            const message = 'Le pokemon demandé n\'est pas disponible ! Veuillez utiliser un autre identifiant'
            res.status(404).json({ message, data: error})
        }
            const message = 'La liste des pokemons a été récupérer avec success'
            res.json({message, Data: pokemons})
        })
            .catch(error => {
            const message = `Le pokemon n\'a pas pu être trouvé. Réessayer dans quelques instants.`
            res.status(500).json({ message, data: error})
        })
    })
    

}




