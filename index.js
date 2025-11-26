var express=require("express")
const app=express()

app.set("view engine","ejs")
app.set("views","./views")
var bodyParser = require('body-parser');

//To parse URL encoded data
app.use(bodyParser.urlencoded({ extended: false }))

//To parse json data
app.use(bodyParser.json())



app.use(express.static("public"))


app.get("/",(req,res)=>{ res.render("home")})


app.get("/login",(req,res)=>{ res.render("login")})

app.get("/contact",(req,res)=>{ res.render("contact")})

app.get("/about",(req,res)=>{ res.render("about")})

// dashboard page
app.get("/dashboard",(req,res)=>{ 
        res.render("dashboard")})

// for cart
app.get("/product/:id",(req,res)=>{
        let productid = req.params.id

       fetch('https://dummyjson.com/products/' +productid)
.then(resp => resp.json())
.then((resp)=>{
        res.render("product",{product: resp})})
});

// for login
app.post("/loginuser",(req,res)=>{
        fetch('https://dummyjson.com/user/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    
    username: req.body.username,
    password: req.body.password,
    expiresInMins: 30, // optional, defaults to 60
  }),
})

// for go to dashboard after login
.then(resp => resp.json())
.then((resp)=>{
      if(resp.message && resp.message == "Invalid credentials"){
    res.redirect("/login?msg=userIdPassIncorrect")
   }else{
    res.redirect("dashboard")
   }
});

})






app.get("/products", async(req,res)=>{

//    let data=  await fetch('https://dummyjson.com/products')
//    let dummyjsonproducts=data.json()

fetch('https://dummyjson.com/products')
.then(resp => resp.json())
.then(resp => {
        res.render("products",{products:resp.products})})
})



app.post("/search",(req,res)=>{ 

  let searchkey=req.body.search
      fetch('https://dummyjson.com/products/search?q=' +searchkey)
.then(resp => resp.json())
.then((resp)=>{
        res.render("products",{products: resp.products})})
});
     






app.listen(1111)
