1.Create Order -> Order id, Order Amount, Order Currency
2.Checkout
3.Razorpay Server will return -> Order ID, Payment ID, Signature
4.Verify Payment Signature == order_id | Payment_id 

1)Creat Account on Razorpay ( razorpay.com )
2)Get : API key and Secret
3)Install NPM Package : razorpay
