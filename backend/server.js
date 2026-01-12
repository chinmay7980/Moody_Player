require('dotenv').config()
const {app} = require('./src/app')
const {connectDB} = require('./src/db/db.js')

connectDB()
.then(()=>{
    app.listen(3000,()=>{
        console.log('server is running on port 3000')
    })
})
.catch((err)=>{
    console.log("Mongo DB connection failed !!! ", err);
})