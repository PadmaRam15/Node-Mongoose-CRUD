import {Router} from 'express';
import Task from '../models/Task.js';


const router = Router();

//CREATE TASK
// POST method  api/tasks
//req.body carries the form data to insert into the database
router.post('/', async(req,res)=>{
    try{
        const task = await Task.create({title:req.body.title});
        res.status(200).json(task);
    }catch(err){
        res.status(500).json({message:err.message});
    }
});


//GET ALL TASKS
//GET method api/tasks
//
router.get('/', async(req,res)=>{
    try{
        const tasks = await Task.find(); // find method is used to get all the tasks 
        res.status(200).json(tasks);
    }catch(err){
        res.status(500).json({error:err.message});
    }
});

//GET SINGLE TASK
//GET method api/tasks/:id
//req.params carries the parameter data
router.get('/:id',async(req,res)=>{
    try{
        const {id} = req.params;
        const task = await Task.findById(id);
        if(!task) return res.status(404).json({error: `Task not found`});
        res.status(200).json(task);
    }catch(err){
        res.status(500).json({error:err.message});
    }
});

//SEARCH title
//GET method api/tasks/title/:title
router.get('/title/:title',async(req,res)=>{
    try{
        const {title} = req.params;
        const task = await Task.findOne({title:title});
        if(!task) return res.status(404).json({error:err.message});
        res.status(200).json(task);
    }catch(err){
        res.status(500).json({error:err.message});
    }
});

//SEARCH completed
//GET method api/tasks/completed/:completed
//return multiple
router.get('/completed/:completed',async(req,res)=>{
    try{
        const {completed} = req.params;
        const task = await Task.find({completed:completed});
        if(!task) return res.status(404).json({error:err.message});
        res.status(200).json(task);
    }catch(err){
        res.status(500).json({error:err.message});
    }
});

//UPDATE TASK
//PUT method api/tasks/:id
//req.params carrires the parameter data
//req.body carries the form data
router.put('/:id',async(req,res)=>{
    try{
        const {id} = req.params;
        const task = await Task.findByIdAndUpdate(
            id, 
            req.body,
            {returnDocument:'after',runValidators:true}
        );
        if(!task) return res.status(404).json({error: `Task not found`});
        res.status(200).json(task);
    }catch(err){
        res.status(400).json({error:err.message});
    }
});

//DELETE TASk
//DELETE method api/tasks/:id
//req.params carries the parameter data
router.delete('/:id',async(req,res)=>{
    try{
        const {id} = req.params;
        const task = await Task.findByIdAndDelete(id);
        if(!task) return res.status(404).json({error: `Task not found`});
        res.status(200).json({message:`Task Deleted Successfully`});
    }catch(err){
        res.status(500).json({error:err.message});
    }
});

export default router;