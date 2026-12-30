const { user } = require('../db/sequelize')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')

module.exports = (app) => {
    app.post('/api/login', (req, res) => {
        user.findOne({ where: { username: req.body.username } })
        .then(foundUser => {
            if (!foundUser) {
                const message = `L'utilisateur demandé n'existe pas.`
                return res.status(404).json({ message })
            }

            return bcrypt.compare(req.body.password, foundUser.password).then(isPasswordValid => {
                if (!isPasswordValid) {
                    const message = `Le mot de passe est incorrect.`
                    return res.status(401).json({ message })
                }

                const token = jwt.sign(
                    { userId: foundUser.id },
                    process.env.JWT_SECRET,
                    { expiresIn: '24h' }
                )

                const message = `L'utilisateur a été connecté avec succès.`
                return res.json({
                    message,
                    data: { id: foundUser.id, username: foundUser.username },
                    token
                })
            })
        })
        .catch(error => {
            const message = `L'utilisateur n'a pas pu être connecté. Réesayer dans quelques instants.`
            console.error(error)
            return res.status(500).json({ message })
        })
    })
}