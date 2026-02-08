const mongoose = require("mongoose");

function connectToDB() {
  mongoose.connect(process.env.MONGO_URI).then(() => {
    console.log("You have connected to the database");
  });
}

module.exports = connectToDB;
