module.exports = (sequelize, DataTypes) => {
    return sequelize.define('user', {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
        },
        username: {
            type: DataTypes.STRING,
            unique: {
                msg: 'Le Nom est déjà pris. Utilisez un autre Nom'
            }
        }, 
        password: {
            type: DataTypes.STRING
        }
    })}