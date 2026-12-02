import mongoose from 'mongoose'
import { DB_PASSWORD } from './secret.js';

const URI = `mongodb+srv://plechintaa_db_user:${DB_PASSWORD}@cluster0.wvzxeqm.mongodb.net/`

mongoose.connect(URI).then(() => {
    console.log('Connected to MongoDB');
}).catch((e) => {
    console.log(e);
})

