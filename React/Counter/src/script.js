console.log("start")//1
Promise.resolve("Promise1").then((msg)=>console.log(msg))
setTimeout(()=>console.log("Timeout"),0)
async function foo() {
    console.log("Async Start");//2
    return "Async Done"
}
foo().then((msg)=>console.log(msg))
console.log("end")//3

//start end async-start promise1 async-done timeout

//start async-start end promise1 async-done timeout

//start async-start end timeout promise1 async-done

//start end async-start timeout promise1 async-done