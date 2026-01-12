const mongoose = require('mongoose')
function connectDB(){
    return mongoose.connect(process.env.MONGODB_URL)
    .then(()=>{
        console.log('connected to DB')
    })
    .catch((err)=>{
        console.log(err)
        process.exit(1)
    })
}

module.exports = {connectDB};