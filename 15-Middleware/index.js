const express = require('express');
const app = express();

app.use((req, res, next) => { 
  console.log("Hello from middleware");  
  next()//if we not use next() then we cannot access any of following route but in console message get print
})

const middlewareForRoute = (req, res, next) => {//Middleware function 
  const login = true

  if(login) {
    next();
  } else {
    res.send('<h1>Loggin first<h1>')
  }
}

app.get('/',(req, res) => {
  res.send("<h1>Home Page</h1>")
});

app.use((req, res, next) => { //If we try to access home route(/) then this middleware will not run
  console.log("Hello from second middleware");  
  next()
})


//middlewareForRoute this middleware only works for /about route
app.get('/about', middlewareForRoute, (req, res) => {
  res.send("<h1>About Page</h1>")
});

app.use((req,res) =>{
  res.send("<h1>Error 404: Page Not Found.</h1>")
})

app.use((err, req, res, next)=>{//Error-handling middleware
  console.error(err.stack)
  res.status(500).send("Something Broke!")
  next()
})

app.listen(3000, () => {
    console.log('Server running on port 3000');
});


//Router level Middleware

/*
const express = require('express');
const app = express();
const router = express.Router();

// router.use((req, res, next) => { 
//   console.log("Hello from middleware");  
//   next()//if we not use next() then we cannot access any of following route but inconsole message get print
// })

const middlewareForRoute = (req, res, next) => {
  const login = true

  if(login) {
    next();
  } else {
    res.send('<h1>Loggin first<h1>')
  }
}

router.get('/',(req, res) => {
  res.send("<h1>Home Page</h1>")
});

// router.use((req, res, next) => { //If we try to access home route(/) then this middleware will not run
//   console.log("Hello from second middleware");  
//   next()
// })


//middlewareForRoute this middleware only works for /about route
router.get('/about', middlewareForRoute, (req, res) => {
  res.send("<h1>About Page</h1>")
});

router.use((req,res) =>{
  res.send("<h1>Error 404: Page Not Found.</h1>")
})

router.use((err, req, res, next)=>{
  console.error(err.stack)
  res.status(500).send("Something Broke!")
  next()
})

app.use('/name', router)

app.listen(3000, () => {
    console.log('Server running on port 3000');
});

*/