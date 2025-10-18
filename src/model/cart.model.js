export default (sequelize, DataTypes) => {
    const Cart = sequelize.define('Cart',{
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true
        },
        userId: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: 'Users',
                key: 'id'
            },
            onDelete: 'CASCADE'

        },
        productId: {
            type: DataTypes.INTEGER,
            allowNull: false,
            referemces: {
                model: 'Products',
                key: 'id'
            },
            onDelete: 'CASCADE'
        },
        quantity: {
            type: DataTypes.INTEGER,
            alowNull:false,
        }
    });
    return Cart;
}