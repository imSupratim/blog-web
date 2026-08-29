const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const User = require('./models/User');
const Post = require('./models/Post');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const cookieParser = require('cookie-parser');
const multer = require('multer');
const fs = require('fs');

const uploadMiddleware = multer({ dest: 'uploads/' });

const app = express();

const salt = bcrypt.genSaltSync(10);
const secret = 'grfhkehr43535jjkgfvhjsbf';

app.use(cors({credentials: true, origin: 'http://localhost:5173'}));
app.use(express.json());
app.use(cookieParser());
app.use(express.urlencoded({extended: true}));
app.use('/uploads', express.static(__dirname + '/uploads'));

app.get('/test', (req, res)=>{
    res.json('test ok')
})


//mongoose.connect('mongodb+srv://blog:xNPU5P6n4Xgsedyo@cluster0.rrdvjbc.mongodb.net/?appName=Cluster0')
async function startServer() {
  try {
    await mongoose.connect(
      'mongodb+srv://iamsamrat45_db_user:bXhONMmpP136IR8z@cluster0.wq1sizu.mongodb.net/?appName=Cluster0'
    );
    console.log('✅ MongoDB connection successful');

    app.listen(4000, () => {
      console.log('🚀 Server is running on Port: 4000');
    });
  } catch (err) {
    console.error('❌ MongoDB connection error:', err);
  }
}

startServer();



app.post('/register', async (req, res)=>{
    const {username, password}=req.body;
    try {
        const userDoc = await User.create({username,
                                           password:bcrypt.hashSync(password, salt)});
        res.json(userDoc);
    } catch (error) {
        console.log(error);
        res.status(400).json(error);
    }
})


app.post('/login', async(req, res) => {
    const {username, password} = req.body;
    const userDoc = await User.findOne({username});
    const passOk = bcrypt.compareSync(password, userDoc.password);
    if(passOk){
        //login
        jwt.sign({username, id:userDoc._id}, secret, {}, (err, token)=>{
            if(err){
                throw err;
            }
            else{
                res.cookie('token', token).json({
                    id: userDoc._id,
                    username
                });
            }
        });
    }
    else{
        res.status(400).json('wrong credentials')
    }
})


app.get('/profile', (req, res)=>{
    const { token } = req.cookies;
    if (!token) {
        return res.status(401).json({ error: "Token not provided" });
    }

    jwt.verify(token, secret, {}, (err, info)=>{
        if(err){
            throw err;
        }
        res.json(info);
    })
})


app.post('/logout', (req, res)=>{
    res.cookie('token', '').json('ok');
})


app.post('/post', uploadMiddleware.single('photo') , async(req, res)=>{
    console.log(req.body);
    console.log(req.file);
    const { originalname, path } = req.file;
    const parts = originalname.split('.');
    const ext = parts[parts.length-1];
    const newPath = path+'.'+ext;
    fs.renameSync(path, newPath);

    const { token } = req.cookies;
    if (!token) {
        return res.status(401).json({ error: "Token not provided" });
    }

    jwt.verify(token, secret, {}, async(err, info)=>{
        if(err){
            throw err;
        }
        const {title, summary, content} = req.body;
        const postDoc = await Post.create({
            title, 
            summary,
            content,
            cover: newPath,
            author:info.id,
        })

        res.json(postDoc)
    })
    //res.json({ message: "Post created" }); 
});


app.get('/post', async (req, res)=>{
    res.json(await Post.find().populate('author', ['username']).sort({createdAt: -1}).limit(20));
})

app.put('/post', async (req, res)=>{
    
})

app.get('/post/:id', async(req,res)=>{
    const {id} = req.params;
    const postDoc = await Post.findById(id).populate('author', ['username']);
    res.json(postDoc);
})

app.listen(4000, ()=>{
    console.log("server is running on Port: 4000");
})


//bXhONMmpP136IR8z
//mongodb+srv://iamsamrat45_db_user:bXhONMmpP136IR8z@cluster0.wq1sizu.mongodb.net/?appName=Cluster0