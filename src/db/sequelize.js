const {Sequelize, DataTypes} = require('sequelize')
const pokemonModel = require('../models/pokemon')
const userModel = require('../models/user')
const pokemons = require('./mock-pokemon')
const bcrypt = require('bcrypt')

const sequelize = new Sequelize(
    'pokedex',  // Nom de la Base de données
    'pokedex_app', // L'identifiant de la base de données
    'bokakatano', // Mot de passe
     {
    host: '127.0.0.1', // Cette configuration permet de localiser où se trouve la base de données
    dialect: 'mariadb', // le Driver que j'ai utiliser pour permettre à sequelize d'intéragir avec la BDD
    dialectOptions: {
    timezone : 'Etc/GMT-2'

    }, 
    logging : false
})

const pokemon = pokemonModel(sequelize, DataTypes)
const user = userModel(sequelize, DataTypes)

 const initDb = () => {
     return sequelize.sync({ force: true}).then(() => {
        console.log('INIT DB')
        pokemons.map(pokemonData => {
            pokemon.create({
                name: pokemonData.name,
                hp: pokemonData.hp,
                cp: pokemonData.cp,
                pictures: pokemonData.picture,
                types: pokemonData.types
            }).then(pokemon => console.log(pokemon.toJSON()))
        })
        
       bcrypt.hash('Ndokwe', 10)
        .then(hash => {
           return user.create({
            username: 'Bolia',
            password: hash
             })
        })
        .then(user => console.log(user.toJSON()))

        console.log('La base de données a été initialisée')
    })
 }


 module.exports = {
    initDb, pokemons, user
 }