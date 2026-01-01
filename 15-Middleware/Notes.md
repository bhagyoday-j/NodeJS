# Middleware is conditional check for users request and based on condition server send response

# use for
-Authenticated User
-Authenticated and administrator
-Valid Age
-Save Log information
-Maintenance Mode
-Error Handling

app.use((req, res, next) => {
  Your code...
  next()
});

app.get('/about', (req, res) => {})
app.get('/gallery',(req, res) => {})

# Types of middleware
-Application-level
-Router-level
-Error-handling
-Built-in
-Third-Party


# Built-in Middleware
-express.json()       ->use in API -> if we want data or sent data in json form then we required this middleware
-express.urlencoded() ->use when if we want data from user, from html forms
-express.static()     ->use when if we want to show static data to user like html,css,js,images,etc 

# Third-party
e.g
-cookie
-sesion
-rate limiting

app.use(express.json())

Note :-
-Middleware works on routes which are below the middleware

-If you want to learn middlewere visit expressjs.com -> Guide -> writing or using middleware
-If you want to learn app 3rd party middlewere -> expressjs.com -> resources -> Middleware 