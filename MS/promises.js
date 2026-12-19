function placeOrder() {
    return new Promise((resolve, reject) => {
        console.log("Processing your order...");

        setTimeout(() => {
            let paymentsuccessful = true;
            if(paymentsuccessful){
                resolve("Payment successful! order placed");
            } else {
                reject("Payment failed! order cancel");
            }
        }, 2000);
    });
};

placeOrder()
    .then((result) => {
        console.log(result);
    })
    .catch((error) => {
        console.log(error);
    })
    .finally(()=>{
        console.log("Order Processing Completed");
    })