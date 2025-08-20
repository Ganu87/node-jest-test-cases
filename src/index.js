const express = require('express')
const userRout= require('./routes/userRoute');
const app =express()
const PORT=process.env.PORT || 3000;

app.use(express.json())

app.use("/users",userRout);

app.listen(PORT,()=>{console.log(`app running on the port ${PORT}`)});

module.exports=app;