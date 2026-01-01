API Security

1) Form Validation (express-validator)
2) CSRF Token (csurf)
4) JWT Authentication (jsonwebtoken)
5) Rate Limiting
6) Helmet

Hacking Techniques :-
-Brute-force attacks
-DDoS (Denial of Service)

Set request limit for id - IP Address 
express packeges - (express-rate-limit) or (express-slow-down)

1)npm install express-rate-limit
2)const rateLimit = require("express-rate-limit")
3)const limiter = rateLimit({
    windowMs : 15*60*1000, // -> in milli seconds(15 min)
    max : 100, // -> maximum requests
    message : "To many requests from this IP, please try again later."
  })
4)app.use(limiter)


Hacking Techniques :-
-Cross-Site Scripting (XSS)
-Clickjscking
-MIME-sniffing attacks
-Information disclosure

Security Headers
-Content-Security-Policy
-Cross-Origin-Embedder-Policy
-Cross-Origin-Resource-Policy
-Origin-Agent-Cluster
-Referrer-Policy
-Strict-Transport-Security
-X-Content-Type-Options
-X-DNS-Prefetch-Control
-X-Download-Options
-X-Frame-Options
-X-Permitted-Cross-Domain-Policies
-X-Powered-By
-X-XSS-Protection

if you don't have knowleage of all above Security Headers then you can simply include *Helmet packege*

1) npm install Helmet
2) const helmet = require("helmet");
3) app.use(helmet());
    //if you want to close some Security Headers then
   app.use(
    helmet({
      contentSecurityPolicy : false,
      xDownloadOptions : false,
    })
   )