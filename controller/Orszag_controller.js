const Orszag = require('../model/Orszag_model')

const OrszagController = {
    async getAll (req, res){
        try{
            const orszag = await Orszag.getAll();
            res.json(orszag)
        }
        catch(error){
            res.status(500).json({error : "Internal Server Error"})
        }
    }
}
module.exports = OrszagController;