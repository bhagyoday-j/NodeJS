When we send SMS ?

login alert
send otp for login
payment confirmation
order confirmation
shipping and delivery updates
appointment reminder
subscription renewals
event reminders
promotional offers
welcome message

SMS Services
-Twilio
-Nexmo
-Plivo
-Fast25MS

1) npm install Twilio
2) const twilio = require('twilio');
3) const accountSid = ;
   const authToken = ;
   const client = new twilio(accountSid, authToken);
4) client.messages.create({
    body : 'Hello from Bhagyoday',
    from : +91 1234567890
    to : +91 9876543210
   })

twilio.com