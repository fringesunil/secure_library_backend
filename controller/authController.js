const User = require("../models/userModel");
const bcrypt = require('bcrypt');


const login = async (req, res) => {
   const {email, password}=req.body;
   const user = await User.findOne({ email: email }).exec();
   if(!user){
    return res.status(404).send("User not found")
   }
   const passwordMatch =  bcrypt.compareSync(password,user.password)
   if(passwordMatch){
        res.status(200).json(
           {
            "status":true,
            "data":{
                "_id":user._id,
                "name":user.name,
                "email":user.email,
            }
           }
        )
   }else{
    res.status(401).json({
        "status":false,
        "data":[]
       })
  }
  }



  module.exports={
    login,
  }