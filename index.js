console.log("Hello this is a JS file");


const { log } = require('console');
const req = require('express')
const app = new req()
const path = require('path')
app.listen(4000,(req,res)=>{
    console.log("Connected successfully");
    
})
app.get('/',(req,res)=>{
    res.send("<h2>This is a Home page</h2>")
})


app.set('view engine','ejs')

app.use(req.static(path.join(__dirname,'public')))
app.use(req.urlencoded({extended:true}))


// app.get('/about',(req,res)=>{
    // res.send("<h2>This is a About page</h2>")
// })

app.get('/userLogin/login',(req,res)=>{
    res.send("<h2>This is a User Login page</h2>")
})

app.get('/contact',(req,res)=>{
    res.send("<h2>This is a Contact page</h2>")
})
app.get('/user/:userID/age/:userAge/',(req,res)=>{
    res.send(req.params)
})

app.get('/search',(req,res)=>{
    res.send(req.query)
})

app.get('/about',(req,res)=>{
    // res.redirect('/contact')
    res.redirect('https://www.google.com')
})

app.get('/me',(req,res)=>{
    // res.redirect('/contact')
    const u = [{
        name:"Subhaash",
        age: 25,
        city: "Hyderabad"
},
{
        name:"Subhaash",
        age: 25,
        city: "Hyderabad"
    }]
    res.send(

        //  ["Hyderabad","Delhi","Bangalore"],

         u
    )
    
})

app.get('/mypage',(req,res)=>{
    res.render('mypage')
})

app.post('/register',(req,res)=>{
    const {username,email,password} = req.body
    console.log(`Username: ${username}, Email: ${email}, Password: ${password}`);
    // alert("Submission successful");
    // res.send("Registration successful");
    res.redirect('/contact')
})

