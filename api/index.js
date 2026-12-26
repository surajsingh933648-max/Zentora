import express from 'express';
import cors from'cors'
import router from './router/router.js';
import dbconnect from './config/db.js';
const app =express();
const PORT=9000;
app.use(cors());
app.use(express.json());
dbconnect();
app.use(router);
app.listen(PORT,()=>{
    console.log(`server is working ${PORT}`);
    
})

export default router;