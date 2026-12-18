console.log("TRAIN AREA!\n\n\n");

/*
    TASK K: 
        Shunday function yozing, u string qabul qilsin va string ichidagi unli harflar sonini qaytarsin.
        MASALAN: countVowels("string") return 1;
*/

function countVowels(stringValue) {
    let count = 0;
    stringValue = stringValue.toLowerCase();

    for (let i = 0; i < stringValue.length; i++) {
        switch (stringValue[i]) {
            case 'a':
                count++;
                break;
            case 'o':
                count++;
                break;
            case 'i':
                count++;
                break;
            case 'u':
                count++;
                break;
            case 'e':
                count++;
        }
    }

    return count;
}




console.log("Result:", countVowels("string"));




/*
    TASK F:

        Yagona string argumentga ega findDoublers nomli function tuzing
        Agar stringda bittadan ortiq bir xil harflar ishtirok etgan bo'lsa
        true yokida false natija qaytarsin.

        MASALAN: findDoublers("hello"); natija true qaytadi. Sababi ikki marotaba takrorlangan 'll' harfi mavjud!
*/

// function findDoublers(stringValue) {
//     let copystr = stringValue;
//     let count = 0;
//     for (let i = 0; i < stringValue.length; i++) {
//         copystr = copystr.slice(1);
//         for (let m = 0; m < copystr.length; m++) {
//             if (stringValue[i] === copystr[m]) {
//                 return true;
//             }
//         }
//     }
//     return false;
// }


// console.log("Result:", findDoublers("helo"));

/*
    TASK D : 

        Shunday function tuzing, u 2ta string parametr ega bolsin, 
        hamda agar har ikkala string bir hil harflardan iborat bolsa true aks holda false qaytarsin

        MASALAN checkContent("mitgroup", "gmtiprou") return qiladi true;
*/

// function checkContent(string1, string2) {
//     const arr = [];
//     const letters = string2.split("");

//     if (string1.length == string2.length) {
//         for (let i = 0; i < string1.length; i++) {
//             for (let m = 0; m < letters.length; m++) {
//                 if (string1[i] === letters[m]) {
//                     arr.push(string1[i]);
//                     letters.splice(m, 1, 0);
//                     break;
//                 }
//             }
//         }

//         if (arr.length == string1.length) {
//             return true;
//         } else {
//             return false;
//         }
//     } else {
//         return false;
//     }
// }

// console.log("Result:", checkContent("mitgroup", "gmtiprou"));





/*
    MITASK-C 

        Shunday class tuzing tuzing nomi Shop, va uni constructoriga 3 hil mahsulot pass bolsin, 
        hamda classning 3ta methodi bolsin, biri qoldiq, biri sotish va biri qabul. Har bir method ishga tushgan vaqt ham log qilinsin.
        MASALAN: const shop = new Shop(4, 5, 2); shop.qoldiq() return hozir 20:40da 4ta non, 5ta lagmon va 2ta cola mavjud! 
        shop.sotish('non', 3) & shop.qabul('cola', 4) & shop.qoldiq() return hozir 20:50da 1ta non, 5ta lagmon va 6ta cola mavjud!
*/

// const moment = require("moment");

// moment().format();

// class Shop {
//     non;
//     lagmon;
//     cola;

//     constructor(non, lagmon, cola) {
//         this.non = non;
//         this.lagmon = lagmon;
//         this.cola = cola;
//     }

//     qoldiq() {
//         console.log(`Hozir: ${moment().format('HH:mm')}da ${this.non}ta non, ${this.lagmon}ta lagmon, ${this.cola}ta cola mavjud!`);
//     };

//     sotish(item, quantity) {
//         if (item === "non") {
//             if (quantity <= this.non) {
//                 this.non -= quantity;
//                 console.log(`${quantity}ta non sotildi!`);
//             } else {
//                 console.log(`Yetarlicha non yo'q! Bizda ${this.non}ta non bor`);
//             }
//         } else if (item === "lagmon") {
//             if (quantity <= this.lagmon) {
//                 this.lagmon -= quantity;
//                 console.log(`${quantity}ta lagmon sotildi!`);
//             } else {
//                 console.log(`Yetarlicha lagmon yo'q! Bizda ${this.lagmon}ta lagmon bor`);
//             }
//         } else if (item === "cola") {
//             if (quantity <= this.cola) {
//                 this.cola -= quantity;
//                 console.log(`${quantity}ta cola sotildi!`);
//             } else {
//                 console.log(`Yetarlicha cola yo'q! Bizda ${this.cola}ta cola bor`);
//             }
//         } else {
//             console.log(`Bizda bunaqa(${item}) mahsulot yo'q!`);
//         }
//     };

//     qabul(item, quantity) {
//         if (item === "non") {
//             this.non += quantity;
//             console.log(`${quantity}ta non qabul qilindi!`);
//         } else if (item === "lagmon") {
//             this.lagmon += quantity;
//             console.log(`${quantity}ta lagmon qabul qilindi!`);
//         } else if (item === "cola") {
//             this.cola += quantity;
//             console.log(`${quantity}ta cola qabul qilindi!`);
//         } else {
//             console.log(`Bizda bunaqa(${item}) mahsulot yo'q!`);
//         }
//     };
// }

// const shop = new Shop(4, 5, 2);

// shop.qoldiq();
// shop.sotish('non', 3);
// shop.qabul('cola', 4);
// shop.qoldiq();



/*
TASK B: 

    Shunday function tuzing, u 1ta string parametrga ega bolsin, hamda osha stringda qatnashgan raqamlarni sonini bizga return qilsin.
    MASALAN countDigits("ad2a54y79wet0sfgb9") 7ni return qiladi.
*/

// const validator = require("validator");

// function countDigits(stringValue) {
//     let count = 0;
//     for (let i = 0; i < stringValue.length; i++) {
//         if (validator.isInt(stringValue[i])) {
//             count++;
//         }
//     }
//     console.log("Result:", count);
// }

// countDigits("adhiur32424huuifah");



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