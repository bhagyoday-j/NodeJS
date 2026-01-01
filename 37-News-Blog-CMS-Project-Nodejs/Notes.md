# CMS

CMS(content management system) ->
  1)FrontEnd
  2)BackEnd -> Control Panel -> add new page, change content, change logo, change theme, create user

NPM Packages for CMS Project ->
-express
-ejs
-express-ejs-layouts
-express-session
-mongoose
-dotenv
-bcryptjs
-jsonwebtoken
-connect-flash
-multer
-slugify
-nodemon







ctrl + f5 => hard refresh 

# Performance Improve 

Fast Loading website

1) Code Minify ✔️
2) Caching -> sever side ✔️
           -> client side ✔️
3) Compression ✔️
4) Asynchronous Code
5) Rate Limit and Limit Payload Size e.g express.json({limit:'100kb'})
6) CDN (Content Delivery Network)
7) Database Optimization -> indexsing
8) Load Balancing
9) Clustering

# 1) Code Minify
html consistes of lot of unnessesary enters, white spaces, comment this increases html file size
Right click -> view page source (ctrl + u) 


-visit npmjs.com/package/express-minify-html-terser
-npm i express-minify-html-terser
In app.js
-const minifyHTML = require('express-minify-html-terser') 
-app.use(minfyHTML({
    override: true,
    exception_url: false,
    htmlMinfier: {
      removeComments: true,
      collapseWhitspace: true,
      collapseBooleanAttributes: true,
      removeAttributeQuotes: true,
      removeEmptyAttributes: true,
      minifyJS: true
    }
 }))

To check performance press F12 -> To open Developer tool

# 2) Caching
# server side

Many packeages 2 femos
-redis
-node-cache

visit npmjs.com/package/node-cache

In middleware/loadCommonData.js
-npm i node-cache
-const NodeCache = require('node-cache')
 //const cache = new NodeCache({ stdTTL:60 }); // 60 min remain in cache
 const cache = new NodeCache();

-Now before getting common data first check data in cache
-Use .lean() to convert mongoodb document to JS object
 
To set data in cache
cache.set('key', value, ttl) // ttl => time in sec

To get data from cache
cache.get('key')

To delete data from cache
cache.del('key')

To delete all cache data
cache.flushAll()

To see key of cache
cache.keys()

# Client side
app.use(express.static(path.join(__dirname, 'public'), { maxAge: '2d' })); //cache for 2 days, h for hours, for milisec don't give any unit


# 3) Compression

visit npmjs.com/package/compression

-npm i compression

app.use(compression()); //Method 1

app.use(compression() { //Method 2
  level:9, // 1-less compress, 9-more compress
  threshold: 10*1024, //above 1kb will compress
  filter:(req, res) => {
    if(req.headers['x-no-compression']) {
     //don't compress responses with this request header
     return false
    }

    //fallback to standard filter funtion
    return compression.filter(req, res)
  }
});

In frontend :-
fetch('path route', {
  headers:{
    'x-no-compression' : 'true'
  }
})







"username": "bmj",
"email": "bmj@gmail.com",
"password": "bmj"