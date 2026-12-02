import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    password: {
        type: String,
        required: true,
    },
    role: {
        type: String,
        default: 'user', // admin
    },
});

const User = mongoose.model('User', userSchema);

// Автоматически удаляет старые индексы (например, userName_1) и применяет актуальные из схемы
User.syncIndexes().catch((err) => console.error('Ошибка синхронизации индексов:', err));

export default User;