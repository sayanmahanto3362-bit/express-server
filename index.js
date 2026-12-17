const app = require('express');

const express = app();

express.use((req,res,next)=>{
    console.log("Server is up and running on port 3000! Ready to handle requests.");
});

express.listen(3000);