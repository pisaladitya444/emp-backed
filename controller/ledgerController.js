const Ledger = require("../model/ledger")

exports.getLedger = async (req,res)=>{
    try {
        const data = await Ledger.find().populate("empCode")
        return res.json({errors:false,data:data})
    } catch (error) {
        return res.status(500).json({errors:true,message:error.message})
    }
}

exports.getLedger = async (req,res)=>{
    try {
        const data = await Ledger.find(req.body)
        return res.json({errors:false,data:data})
    } catch (error) {
        return res.status(500).json({errord:true,message:error.message})
    }
}

exports.postLedger = async (req,res)=>{
    try {
        const data = await Ledger.create(req.body)
        return res.json({errors:false,data:data})
    } catch (error) {
        return res.status(500).json({errors:true,message:error.message})
    }
}

exports.putLedger = async (req,res)=>{
    try {
        const data = await Ledger.findByIdAndUpdate(req.params.id,req.body,{new:true})
        return res.json({errors:false,data:data})
    } catch (error) {
        return res.status(500).json({errors:true,message:error.message})
    }
}

exports.deleteLedger = async (req,res)=>{
    try {
        const data = await Ledger.findByIdAndDelete(req.params.id)
        return res.json({errors:false,data:data})
    } catch (error) {
        return res.status(500).json({errors:true,message:error.message})
    }
}

