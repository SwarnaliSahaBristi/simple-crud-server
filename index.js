const express = require('express');
const cors = require('cors');
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
const app = express()
require('dotenv').config()
const port = process.env.PORT || 3000;

//middleware
app.use(cors());
app.use(express.json());

// simpleDBUser
// nen1eAAAue4rYp3I
const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASSWORD}@cluster2002.1tfbne8.mongodb.net/?appName=Cluster2002`;

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

app.get('/',(req,res)=>{
    res.send('Simple crud server is coming')
})

async function run() {
  try {
    await client.connect();

    const userDB = client.db('userDB');
    const userCollection = userDB.collection('users');

    app.get('/users', async(req,res)=>{
      const cursor = userCollection.find();
      const result = await cursor.toArray();
      res.send(result);
    })

    app.get('/users/:id', async(req,res)=>{
      const id = req.params.id;
      console.log('need user with id', id)
      const query = {_id: new ObjectId(id)}
      const result = await userCollection.findOne(query);
      res.send(result);
    })

    // add database related apis here
    app.post('/users', async(req,res)=>{
      const newUser = req.body;
      console.log('userInfo' , newUser)
      const result = await userCollection.insertOne(newUser);
      res.send(result);
    })

    app.patch('/users/:id',async(req,res)=>{
      const id = req.params.id;
      const updatedUser = req.body;
      console.log('to update',id,updatedUser)
      const query = {_id: new ObjectId(id)}
      const update = {
        $set: {
            name: updatedUser.name,
            email: updatedUser.email
        }
      }
      const options ={}
      const result = await userCollection.updateOne(query,update,options)
      res.send(result)
    })

    app.delete('/users/:id', async(req,res)=>{
      const id = req.params.id;
      const query = {_id: new ObjectId(id)}
      const result = await userCollection.deleteOne(query);
      res.send(result);
    })

    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {
    // await client.close();
  }
}
run().catch(console.dir);

app.listen(port, ()=>{
    console.log(`Simple crud server is running on port: ${port}`)
})