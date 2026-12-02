import mongoose from 'mongoose'
const taskSchema = mongoose.Schema({
    description: {
        type: String,
        require: true,
    },
    completed: {
        type: Boolean,
        default: false
    },
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        require: true,
    }, 
});

const Task = mongoose.model('Task', taskSchema);
export default Task;

;
