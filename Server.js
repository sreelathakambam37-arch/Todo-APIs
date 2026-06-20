const express=require('express');
const mongoose=require('mongoose');
const TodoSchema=require('./Model');
const app=express();

app.use(express.json());


mongoose.connect('').then(
    ()=>console.log('connected to database......')
).catch(err=>console.log(err))

app.post('/add_todo', async (req,res)=>{ 
    const {title} = req.body;
    const {description} = req.body;
    try{
        const newData = new TodoSchema({title,description});
        await newData.save();
        return res.json({message: "user data send succesfully"});
    }    
    catch(err){
        console.log(err.message);
    }
});

app.put('/update/:id', async (req,res)=>{
    const {title} = req.body;
    const {description}  = req.body;
    try{
        await TodoSchema.findByIdAndUpdate(req.params.id, {title,description},{returnDocument: "after"});
        return res.json({message: "user data updated successfully"});
    }
    catch(err){
        console.log(err.message);
    }
});


app.get('/get_all_todo', async (req,res)=>{
    try{
        const alltodo = await TodoSchema.find()
        return res.json(alltodo)
    }
    catch(err){
        console.log(err.message);
    }

})

app.get('/get_todo/:id', async (req,res)=>{
    try{
        const todo = await TodoSchema.findById(req.params.id)
        return res.json(todo)
    }
    catch(err){
        console.log(err.message);
    }
})

app.delete('/delete/:id', async (req,res)=>{
    try{
        await TodoSchema.findByIdAndDelete(req.params.id);
        return res.json({message: "user data deleted successfully"})
    }
    catch(err){
        console.log(err.message);
    }
})

app.listen(3000,()=>console.log('server running on http://127.0.0.1:3000......'))

