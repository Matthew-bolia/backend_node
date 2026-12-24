const validTypes = ['Plante', 'Poison', 'Feu', 'Eau', 'Insecte', 'Vol', 'Normal', 'Homme', 'personne']

module.exports = (sequelize, DataTypes) => {
    return sequelize.define('pokemon', {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
        }, 

        name: {
            type: DataTypes.STRING,
            allowNull: false,
            validate: {
                notEmpty: { msg: 'ce champ est obligatoire'}
            },
            unique: {
                msg: 'Le nom est déjà pris. Utilisez un autre Nom.'
            }
        },

        hp: {
            type: DataTypes.INTEGER,
            allowNull: false,
            validate: {
                isInt: { msg: 'Utilisez uniquement des nombres entiers pour les points de vie.'},
            min: {
                    args: [0],
                    msg: 'Les points de vie doit être suppérieur ou égale à 0.'
            },
            max: {
                    args: [999],
                    msg: 'Les points de vie doivent être inférieur ou égale à 999. '
                },
            notNull: { msg: 'Les points de vie sont une propriété requise.'}
            },
        },
 
        cp: {
            type: DataTypes.INTEGER,
            allowNull: false,
            validate: {
                isInt: { msg: 'Utilisez uniquement des nombres entiers pour le point de vie'},
            min: {
                args: [0],
                msg: 'Les points de dégât doivent être supérieus ou égale à 0.'
            },
             max: { 
                    args: [99],
                    msg: 'Les points de dégâts doivent être supérieus ou égale à 99.'
                },
                notNull: { msg: 'Les points de vie sont une propriété requise'}
            }
        },

        pictures: {
            type: DataTypes.STRING,
            allowNull: false,
            validate: {
                isUrl: { msg: 'Veuillez entrer votre URL'},
                notNull: { msg: 'L\'Url est une requis pour ce champ'}
            }
        },

        types: {
            type: DataTypes.STRING,
            allowNull: false,
            get() {
                return this.getDataValue('types').split(',')
            },
            set(types) {
                this.setDataValue('types', types.join())
            }, 
            validate:{
                isTypesValid(value) {
                    if(!value) {
                        throw new error('Un pokemon doit avoir au moins un Type.')
                    }
                    if(value.split(',').length > 3) {
                        throw new error('Un pokemon ne peut pas avoir plus de trois(3) types.')
                    }
                    const types = value.split(',').map(type => type.trim()) 
                    for(const type of types) {
                        if(!validTypes.includes(type)) {
                            throw new Error(`Le type de pokemon doit appartenir à la liste syuivante ${validTypes}`)
                        }
                    }
                }
            }
        },

    },{
        timestamps: true,
        createdAt: 'created',
        updatedAt: false

    })
}