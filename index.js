require('dotenv').config()
const express = require('express');
const app = express();
const port = 3000;
const mongoose = require('mongoose');
const userRoutes = require(`./routes/userRouter`)
const bookRoutes = require(`./routes/bookRoutes`)
const authRoutes = require(`./routes/authRoutes`)
app.use(express.json())
app.use('/user',userRoutes)
app.use('/book',bookRoutes)
app.use('/auth',authRoutes)

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});

main().then(()=> console.log("Connected")).catch(err => console.log(err));

async function main() {
  await mongoose.connect(process.env.DATA_BASE_URL);
}