const db = require('../config/db')
class Orszag {
    static async getAll(){
        try{
            const [rows] = await db.query("SELECT * FROM orszagok")
            return rows
        }
        catch(error){
            console.error(error)
        }
    }
}

module.exports = Orszag