//this file used for too create server
const express = require("express")


const app = express()
app.use(express.json())  //middleware to parse incoming JSON requests 
const notes = []

// post
    app.post ('/notes',(req , res)=>{
        notes.push(req.body)
        res.status(201).json({message: "note created successfully"})
    })
// get
    app.get('/notes',(req,res)=>{
        res.status(200).json({
            message: "notes retrieved successfully",
            notes: notes
        })
    })

    // delete
    app.delete('/notes/:index',(req,res)=> {
       const index= req.params.index
       delete notes[index] /*1. delete the note at the specified index from the notes array */
       res.status(200).json({
        message: "note deleted successfully"
       })

    })
    //patch data is already on server and we want to update it
    app.patch("/notes/:index", (req,res)=>{
        const index = req.params.index 
        const description = req.body.description

        notes[index].description = description
        res.status(200).json({
            message: "note updated successfully"
        })
    })
module.exports = app