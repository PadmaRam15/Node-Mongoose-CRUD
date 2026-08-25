import mongoose from 'mongoose';


const taskSchema = new mongoose.Schema(
    {
        title :{
            type:String,
            required:true, //required field
        },
        completed : {
            type : Boolean,
            default : false, // default process so false
        },
    },
    {
        timestamps : true, // to update create and update time automatic
    }
);

//Table schema connection in mongoose
const Task = mongoose.model('Task', taskSchema);

export default Task;