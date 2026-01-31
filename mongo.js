const mongoose = require('mongoose');

mongoose.connect("mongodb+srv://gowthamb25mca_db_user:Gowtham0810@cloud-connectivity.q2pio8e.mongodb.net/clouddb")
    .then(() => {
        console.log("MongoDB Connected Successfully");
    })
    .catch((err) => {
        console.log("MongoDB Connection Failed:", err);
    }); 

module.exports = mongoose;