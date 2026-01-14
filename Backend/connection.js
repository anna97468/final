const mongoose = require("mongoose");
//Write missing code 
mongoose
  .connect("mongodb+srv://annajukken1_db_user:ZxQWM1RTn6M79ttY@final.yyqxfsu.mongodb.net/?appName=final"
   
  )
  .then(() => {
    console.log("Connected to DB");
  })
  .catch((error) => {
    console.log(error);
  });
