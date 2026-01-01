const express = require('express');
const app = express();
const mongoose = require('mongoose');
const path = require('path');
const expressLayouts = require('express-ejs-layouts');
const cookieParser = require('cookie-parser');
//const minifyHTML = require('express-minify-html-terser')
const flash = require('connect-flash');
//const compression = require('compression');
require('dotenv').config();

// Middleware
app.use(express.json({limit: '10mb'}));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use(express.static(path.join(__dirname, 'public')));
app.use(cookieParser());
app.use(expressLayouts);
app.set('layout','layout')
//app.use(compression()); //Method 1
// app.use(compression() { //Method 2
//  level:9, // 1-less compress, 9-more compress
//  threshold: 10*1024, //above 1kb will compress
//  filter:(req, res) => {
//    if(req.headers['x-no-compression']) {
//     //don't compress responses with this request header
//     return false
//    }

//    //fallback to standard filter funtion
//    return compression.filter(req, res)
//  }
// });

// Middleware for code minify
// app.use(minfyHTML({
//   override: true,
//   exception_url: false,
//   htmlMinfier: {
//     removeComments:             true,
//     collapseWhitspace:          true,
//     collapseBooleanAttributes:  true,
//     removeAttributeQuotes:      true,
//     removeEmptyAttributes:      true,
//     minifyJS:                   true
//   }
// }))

// View Engine
app.set('view engine', 'ejs');

//Database Connection
mongoose.connect(process.env.MONGODB_URI)

// Routes
app.use('/admin',(req, res, next) =>{
  res.locals.layout ='admin/layout';
  next();
})
app.use('/admin', require('./routes/admin'));

app.use('/', require('./routes/frontend'));

const port = process.env.PORT || 3000;
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
