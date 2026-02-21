const mongoose = require('mongoose')

const connection = mongoose.connect('mongodb://0.0.0.0/SHREYIANS').then(()=>{
    console.log("connected to data base yeh !!!")
})

module.exports = connection