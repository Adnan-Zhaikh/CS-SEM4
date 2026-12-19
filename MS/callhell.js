function loginUser(callback) {
    console.log("Logging in...");
    setTimeout(()=>{
        console.log("Login successfull");
        callback();
    }, 2000);
}

function getCart(callback) {
    console.log("Getting cart details.... ");
    setTimeout(()=>{
        console.log("Cart Received");
        callback();
    }, 2000);
}

function makePayment(callback) {
    console.log("Processing payment.....");
    setTimeout(() => {
        console.log("Payment successful")
        callback();
    }, 2000);
}

function generateOrder(callback) {
    console.log("Generating order.....");
    setTimeout(() => {
        console.log("Order generated");
        callback();
    }, 2000);
}

loginUser(function(){
    getCart(()=>{
        makePayment(()=>{
            generateOrder(()=>{
                console.log("Order Complete")
            })
        })
    })
})