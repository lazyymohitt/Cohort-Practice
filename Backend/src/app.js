// this file is generally  create for Server creation


const express = require("express");

const noteModel = require("./models/note.model")

const app = express()
app.use(express.json())
app.post("/api/notes",async(req,res)=>{
    const {title , description} = req.body

    const note =  await noteModel.create({
      title,
      description,
    });


    res.status(201).json({
        message:"Your note Created successfully"
    })


})


app.get("/api/notes",async (req,res)=>{
    const notes = await noteModel.find()

    res.status(200).json({
        message:"You Notes has Been Successfullly Fetched",
        notes
    })
})

app.delete("/api/notes/:id",async (req,res)=>{
    const id = req.params.id 

    await noteModel.findByIdAndDelete(id)

    res.status(200).json({
        message:"Note successfully deleted"

    })
})

module.exports = app