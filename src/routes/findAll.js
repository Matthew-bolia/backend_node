const { Sequelize } = require('sequelize')
const { pokemon } = require('../db/sequelize')
const { Op } = require('sequelize')
const auth = require('../auth/auth')


module.exports = (app) => {
    app.get('/api/pokemons', auth, (req, res) => {
        if(req.query.name) {
            const name = req.query.name     
            const limit = parseInt(req.query.limit) || 5

            if(name.length < 2) {
                const message = 'Le nombre de recherche doit contenir 2 caractères'
                res.status(400).json({ message })
            }

            return pokemon.findAndCountAll({ 
                where: {
                     name: {
                     [Op.like]: `%${name}%` // Cette fonction permet de chercher un pokemon 
                    }
                },
                order: ['name'], // Récupération de la liste par Ordre croissant.
                limit: limit
        })
            .then(({ count, rows }) => {
                const message = `Il y a ${count} pokemons qui correspondent au terme de recherche ${name}.`
                res.json({ message, data: rows})
            })
        }else {
            pokemon.findAll({ order: ['name'] })
        .then(pokemon => {
            const message = 'La liste des pokemons'
            res.json({message, Data: pokemon})
        })
        .catch(error => {
            const message = `La liste des pokemons n'a pas pu être récupérer ! Veuillez réessayer plutard.`
            res.status(500).json({message, data: error})
        }) 
        }
    })
}