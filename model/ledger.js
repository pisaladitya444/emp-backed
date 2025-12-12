const mongoose = require("mongoose")

const ledgerSchema = new mongoose.Schema({
    empCode:{
        type:mongoose.SchemaTypes.ObjectId,
        ref:"Employe3",
    },
    salary:{
        type:Number,
        required:true
    }
},{timestamps:true})

module.exports = mongoose.model("Leger1",ledgerSchema)
