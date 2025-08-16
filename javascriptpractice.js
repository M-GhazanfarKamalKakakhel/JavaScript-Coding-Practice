// let promise1 = new Promise((resolve)=>{
//     setTimeout(()=>{
//         resolve("hello javascript");
//     } , 2000)
// }) ;

// promise1.then((message)=>{
//     console.log(message)
// });


// let promise1 = new Promise((resolve,reject)=>{
//     setTimeout(()=>{
//         let internetspeed = Math.floor(Math.random()*10)+1;
//         if(internetspeed > 6 ){
//             resolve("data saved");
//         }else{
//             reject("the data is not saved");
//         }

//     },2000)
// }).then((message)=>{
//     console.log(message);
// }).catch((error)=>{
//     console.log(error);
// }
// )

// let promise1 =new Promise((resolve)=>{
//     resolve(10);
// })
// .then((num)=>{
//     return num*2;
// }).then((num)=>{
//     return num+10;
// }).then((num)=>{
//     return num-3;
// }).then((num)=>{
//     console.log(`the result is : ${num}`);
// })

// function checknumber(num) {
//     return new Promise ((resolve,reject)=>{
//         if(num>0){
//             resolve("the number is positive");
//         }else{
//             reject("the number is negative");
//         }
//     })
// }

// checknumber(-1)
// .then((message)=>{
//     console.log(message);
// }).catch((error)=>{
//     console.log(error)
// })

// function getrandnumber(){
//     return new Promise ((resolve,reject)=>{
//         setTimeout(()=>{
//             let randnumber = Math.floor(Math.random()*100)+1;
//             if(randnumber>50){
//                 resolve("the number is greater than 50 and the number is : "+ randnumber);
                
//             }else{
//                 reject("the number is less than 50 and the number is : "+randnumber );
                
//             }
//         },1000)
//     })
// }

// getrandnumber().then((message)=>{
//     console.log(`${message}`);
// }).catch((error)=>{
//     console.log(`${error}`);
// })


// let promise = new Promise((resolve)=>{
//     resolve("apple");
// }).then((fruit)=>{
//     return fruit.toUpperCase();
// }).then((fruit)=>{
//     return fruit.split("").reverse().join("");
// }).then((fruit)=>{
//     console.log(`the final result is :${fruit}`);
// })

// function downloadfile(filename){
//     return new Promise((resolve)=>{
//         setTimeout(()=>{
//             resolve(`download completed :${filename}`)
//         },3000)
//     })
// }
// downloadfile("whatsapp").then((message)=>{
//     console.log(message);
// })


// let promise = new Promise((resolve,reject)=>{
//     setTimeout(()=>{
//         let success = Math.random() > 0.5;

//         if(success){
//             resolve("task completed");
//         }else{
//             reject("task not completed");           
//         }
//     },1500)
// }).then((message)=>{
//     console.log(message);
// }).catch((error)=>{
//     console.log(error);
// }).finally(()=>{
//     console.log("task finished");
// })


// let promise = new Promise((resolve)=>{
//     resolve(3);
// }).then((num)=>{
//     return num * 3;
// }).then((num)=>{
//     return num+5;
// }).then((num)=>{
//     return num/2;
// }).then((num)=>{
//     console.log(`the final result is :${num}`);
// })


// let h1 = document.querySelector("h1");

// function changecolor(color,delay){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             h1.style.color = color;
//             resolve();
//         },delay);
//     });
// }

// async function run() {
//     await changecolor("red",500);
//     await changecolor("golden",500);
//     await changecolor("yellow",500);
//     await changecolor("green",500);
//     await changecolor("blue",500);
//     await changecolor("aqua",500);

// }

// run();


let url = "https://dog.ceo/api/breeds/image/random"