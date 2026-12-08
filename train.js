console.log("TRAIN AREA!\n\n\n");

/*
TASK B: 

Shunday function tuzing, u 1ta string parametrga ega bolsin, hamda osha stringda qatnashgan raqamlarni sonini bizga return qilsin.
MASALAN countDigits("ad2a54y79wet0sfgb9") 7ni return qiladi.
*/

const validator = require("validator");

function countDigits(stringValue) {
    let count = 0;
    for (let i = 0; i < stringValue.length; i++) {
        if (validator.isInt(stringValue[i])) {
            count++;
        }
    }
    console.log("Result:", count);
}

countDigits("adhiur32424huuifah");



/*
    A-TASK: 

Shunday 2 parametrli function tuzing, hamda birinchi parametrdagi letterni ikkinchi parametrdagi sozdan qatnashga sonini return qilishi kerak boladi.
MASALAN countLetter("e", "engineer") 3ni return qiladi.

masalani yechimi:
*/

// function countLetter(letter, stringValue) {
//   let count = 0;
//   const stringLower = stringValue.toLowerCase();
//   for (let i = 0; i < stringLower.length; i++) {
//     if (stringLower[i] === letter) {
//       count++;
//     }
//   }
 
//   console.log("Result:", count);
// };

// countLetter('a', 'Alphabet');


// console.log("Jack Ma maslahatlari");
// const list = [
//     "yaxshi talaba bo'ling", // 0-20
//     "to'g'ri boshliq tanlang va ko'roq hato qiling",  // 20-30
//     "o'zingizga ishlashingizni boshlang",  // 30-40
//     "siz kuchli bo'lgan narsalarni qiling",  //40-50
//     "yoshlarga investitsiya qiling", // 50-60
//     "endi dam oling, foydasi yo'q endi"  // 60
// ];

// async function maslahatBering(a, callback) {
//     if(typeof a !== 'number') callback("insert number", null);
//     else if(a <= 20) callback(null, list[0]);
//     else if(a > 20 && a <= 30) callback(null, list[1]);
//     else if(a > 30 && a <= 40) callback(null, list[2]);
//     else if(a > 40 && a <= 50) callback(null, list[3]);
//     else if(a > 50 && a <= 60) callback(null, list[4]);
//     else {
//         setInterval(function() {
//                 callback(null, list[5]);
//             }, 1000);
//     }
// }


// ASYNC function
// async function maslahatBering(a) {
//     if(typeof a !== 'number') throw new Error("insert number");
//     else if(a <= 20) return list[0];
//     else if(a > 20 && a <= 30) return list[1];
//     else if(a > 30 && a <= 40) return list[2];
//     else if(a > 40 && a <= 50) return list[3];
//     else if(a > 50 && a <= 60) return list[4];
//     else {
//         // return list[5];

//         return new Promise((resolve, reject) => {
//             // setTimeout(function() {
//             //     resolve(list[5]);
//             // }, 5000);
//             setInterval(function() {
//                 resolve(list[5]);
//             }, 1000);
//         }); 

//         // setTimeout(function() {
//         //     return list[5];
//         // }, 5000);  
//     }
// }


// console.log("passed here 0");
// maslahatBering(65, (err, data) => {
//     if(err) console.log("ERROR", err);
//     else console.log('javob:', data);
// });

// console.log("passed here 1");



// call via then/catch
// maslahatBering(25).then(data => {
//     console.log("javob:", data);
// }).catch(err => {
//     console.log("ERROR", err);
// });

// console.log("passed here 1");



// call via async/await
// async function run() {
//     let javob = await maslahatBering(25);
//     console.log(javob);
//     javob = await maslahatBering(70);
//     console.log(javob);
//     javob = await maslahatBering(41);
//     console.log(javob);
// }
// run();