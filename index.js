import express from "express";
import mongoose from "mongoose";
import bcrypt from "bcrypt"

const app = express();
const PORT = 3000;

//  middleware 
app.use(express.json());

const dbconnect = async () => {
    try {
        
        mongoose.connect("mongodb://localhost:27017/jobs-db ")
        console.log("Connected to database Succesfully")
    } catch (error) {
        console.log(error)
    }
}
dbconnect();

const userSchema = new mongoose.Schema({
    fullname: {
      type: String,
      required: true,
    },
    city: {
      type: String,
      required: true,
    },
    dob: {
      type: Date,
      required: true,
    },
    experienceYear: {
      type: Number,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    contact: {
      type: String,
      required: true,
    },
    password: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      enum: ["user", "admin"], 
      default: "user",
    },
  });
  
  // Model
  const User = mongoose.model("users", userSchema);
  



app.get("/", async(req, res) => {
  res.send("Welcome to the server");
});

//  post method 

app.post("/users",async(req,res)=>{
    //  for trial
    // res.status(201).send("user registred succesfully")
    try {
        const user = req.body;
        const hashedPassword = await bcrypt.hash(user.password, 10);
        user.password=hashedPassword;
        await User.create(user)
        console.log("user created succesfully")
        res.send("user created succesfully")
        
    } catch (error) {
        console.log(error);
        res.status(500).send("internal server error")
    }

})

app.post("/users/login",async(req,res)=>{
    let user = await userSchema.findOne({});

})


app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
