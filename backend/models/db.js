const mongoose = require('mongoose'); //mongoose is library to manege database collection and manege database operation

const mongo_url = process.env.MONGO_URL;

mongoose.connect(mongo_url)
.then(() => {
    console.log('MongoDB Connected...');
}).catch((err) => {
    console.log('Mongodb connection error:', err);
})