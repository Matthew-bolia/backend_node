const jwt = require('jsonwebtoken')

module.exports = (req, res, next) => {
    const authorizationHeader = req.headers.authorization

    if (!authorizationHeader) {
        const message = `Vous n'avez pas fourni de jeton d'authentification. Ajoutez-en dans l'en tête de la quête.`
        return res.status(401).json({ message })
    }

    const [scheme, token] = authorizationHeader.split(' ')
    if (scheme !== 'Bearer' || !token) {
        return res.status(401).json({ message: 'Format du jeton invalide. Utilisez Bearer <jeton>.' })
    }

    jwt.verify(token, process.env.JWT_SECRET, (error, decodedToken) => {
        if(error) {
            const message = `L'utilisateur n'est pas autorisé à acceder à cette ressource.`
            return res.status(401).json({ message })
        }

        const userId = decodedToken.userId
        if(req.body.userId && req.body.userId !== userId) {
            const message = `L'identitifiant de l'utilisateur est invalide.`
            return res.status(401).json({ message })
        }else {
            next()
        }
    })
}