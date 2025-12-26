const{MongoClient}=require('mongodb');
const url='mongodb://localhost:27017';
const dbName='game';
const client=new MongoClient(url);
let db;

async function connectDB(){
    try{
        await client.connect();
        console.log('MongoDB connected');
        db=client.db(dbName);
    }catch(err){
        console.error(err);
        process.exit(1);
    }
}