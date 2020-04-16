const express = require('express')
const fs = require('fs')

const app = express()
const port = 3000

app.get('/',(req,res)=>{
    res.send("hello world")
})

app.post('/notes/add',(req,res)=>{
    fs.writeFile('snow.txt','i am snow',(error)=>{
        if (error) {
            console.log("error occurs in adding a note")
            return res.status(500).send("error in adding a file")
        }
        res.send("file is written")
        console.log("notes is writen")
    })
})