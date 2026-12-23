import {
    Column,
    DataType,
    Default,
    Model,
    PrimaryKey,
    Table,
} from 'sequelize-typescript';

export enum OrderStatus {
    PENDING = 'PENDING',
    CONFIRMED = 'CONFIRMED',
    SHIPPED = 'SHIPPED',
    CANCELLED = 'CANCELLED',
}

@Table({
    tableName: 'orders',
    timestamps: true,
})
export class Order extends Model {
    @PrimaryKey
    @Default(DataType.UUIDV4)
    @Column(DataType.UUID)
    declare id: string;

    // References User.id (UUID stored in PostgreSQL)
    @Column({ type: DataType.STRING(64), allowNull: false })
    declare userId: string;

    // References Product._id (ObjectId hex string stored in MongoDB)
    @Column({ type: DataType.STRING(64), allowNull: false })
    declare productId: string;

    @Column({ type: DataType.STRING(150), allowNull: false })
    declare productName: string;

    @Column({ type: DataType.INTEGER, allowNull: false })
    declare quantity: number;

    @Column({ type: DataType.DECIMAL(10, 2), allowNull: false })
    declare unitPrice: number;

    @Column({ type: DataType.DECIMAL(10, 2), allowNull: false })
    declare totalPrice: number;

    @Default(OrderStatus.PENDING)
    @Column({
        type: DataType.ENUM(...Object.values(OrderStatus)),
        allowNull: false,
    })
    declare status: OrderStatus;
}