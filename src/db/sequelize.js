const {Sequelize, DataTypes} = require('sequelize')
const pokemonModel = require('../models/pokemon')
const userModel = require('../models/user')
const pokemons = require('./mock-pokemon')
const bcrypt = require('bcrypt')

const sequelize = new Sequelize(
    process.env.DB_NAME,
    process.env.DB_USER,
    process.env.DB_PASSWORD,
    {
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT || 4000),
    dialect: 'mysql',
    dialectOptions: {
        timezone: 'Etc/GMT-2',
        ssl: {
            require: true,
            rejectUnauthorized: true
        }
    },
    logging: true
    }
)

const pokemon = pokemonModel(sequelize, DataTypes)
const user = userModel(sequelize, DataTypes)

const initDb = async () => {
    await sequelize.sync()

    for (const pokemonData of pokemons) {
        await pokemon.findOrCreate({
            where: { name: pokemonData.name },
            defaults: {
                name: pokemonData.name,
                hp: pokemonData.hp,
                cp: pokemonData.cp,
                pictures: pokemonData.picture,
                types: pokemonData.types
            }
        })
    }

    const adminPassword = await bcrypt.hash(process.env.ADMIN_PASSWORD, 10)
    await user.findOrCreate({
        where: { username: process.env.ADMIN_USERNAME },
        defaults: { password: adminPassword }
    })

    console.log('La base de données a été initialisée')
}

module.exports = {
    initDb, pokemons, user
}