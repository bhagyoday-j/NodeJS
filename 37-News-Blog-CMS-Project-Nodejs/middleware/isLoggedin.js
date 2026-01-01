const jwt = require('jsonwebtoken');

const isLoggedIn = async (req, res, next) => {
  try {
    const token = req.cookies.token;
    if (!token) return res.redirect('/admin/');

    const tokenData = jwt.verify(token, process.env.JWT_SECRET);
    // console.log(tokenData)
    //Following data get send to next routes/midleware when jwt verify and next() gets call 
    req.id = tokenData.id;
    req.role = tokenData.role;
    req.fullname = tokenData.fullname;
    next();
  } catch (error) {
    res.status(401).send('Unauthorized: Invalid token');
  }
};

module.exports = isLoggedIn