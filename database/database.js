const mongoose = require('mongoose');


const connectToDB = async()=>{
    try{
        await mongoose.connect('mongodb://localhost:27017/Node-auth');
        console.log('Connection to database is successful');
    }catch(e){
        console.log(e);
        process.exit(1);
    }
}


module.exports = connectToDB;