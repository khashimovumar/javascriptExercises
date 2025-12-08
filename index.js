//  Katta harflarini ajratish

// let str = "Web Brain Academy";

// let upper = '';

// for (let i = 0; i < str.length; i++) {
//   let ch = str[i]

//   if (ch >= "A" && ch <= "Z") {
//     upper += ch
//   }
// }

// console.log(upper);

// if (!undefined) {
//   console.log("salom");
// }




// --------------- Raqamlarni ajratish -----------



// let str2 = "Frontend $100 1 oy uchun. oldindan to'lov qilsa $20 chegirma bor.";
// let result2 = "";
// let pul = "";

// for (let i = 0; i <= str2.length; i++) {
//   let ch = str2[i];

//   if (ch === '$') {
//     pul = pul + ch;         // Pul belgisi qo'shildi
//     let j = i + 1;

//     while (str2[j] >= '0' && str2[j] <= '9') {
//       pul = pul + str2[j];  // Keyingi raqamlarni yig'amiz
//       j++;
//     }

//     result2 = result2 + pul + ", ";
//     pul = "";
//   }
// }

// console.log(result2); // $100, $20




// let str = 'Frontend $100 oylik tolov uchun. Oldindan tolov qilsa $20 chegirma bor'

// let pul = "";

// let result2 = "";

// for (i = 0; i < str.length; i++) {
//   let ch = str[i];

//   if (ch === "$") {
//     pul = pul + ch;
//     let j = i + 1;

//     while (str[j] >= '0' && str[j] <= 9) {
//       pul = pul + str[j]
//       j++
//     }
//     result2 = result2 + pul + ", ";
//     pul = ""\
//   }
// }

// console.log(result2);



// let str = "Today is 12. Price is 300. Year: 2024";

// let current = ""; // vaqtincha raqamlarni yig'amiz

// for (let i = 0; i < str.length; i++) {
//   let ch = str[i];

//   // Agar belgi raqam bo'lsa — yig'amiz
//   if (ch >= '0' && ch <= '9') {
//     current = current + ch;
//   }
//   else {
//     // Agar raqam tugasa, chiqarib yuboramiz
//     if (current !== "") {
//       console.log(current);  // natijani shu yerda chiqaramiz
//       current = "";          // keyingisi uchun bo'shatamiz
//     }
//   }
// }

// // oxirida raqam tugab qolgan bo‘lsa uni ham chiqaramiz
// if (current !== "") {
//   console.log(current);
// }


//   ------------ Matndan faqat kichik harflarni ajratish ------------

// let str = 'WebBrain AcadeMy';
// let kichikHarf = "";

// for (let i = 0; i <= str.length; i++) {
//   let ch = str[i];

//   if (ch >= 'a' && ch <= 'z') {
//     kichikHarf += ch
//   }
// }


// console.log(kichikHarf);



// let str = " web124academy56";

// let result = ""

// for (let i = 0; i <= str.length; i++) {
//   let ch = str[i];

//   if (ch >= '0' && ch <= '9') {
//     result += ch
//   }
// }

// console.log(result);



// -------------- Matndan faqat punktuatsiya belgilarini ajratish ---------------



// let str = "Salom, dunyo! Qalaysan ? @#";
// let getCharacter = "";

// for (let i = 0; i <= str.length; i++) {
//   let char = str[i];

//   if (char === "?" || char === "!" || char === "." || char === "," || char === "@" || char === "#") {
//     getCharacter += char
//   }
// }
// console.log(getCharacter);


// let str = 'webbrain academy';
// let result = "";


// for (let i = 0; i <= str.length; i++) {
//   let ch = str[i];

//   if (ch !== 'a' && ch !== 'o' && ch !== 'u' && ch !== "i" && ch !== 'e') {
//     result += ch
//   }

// }

// console.log(result);



// let str = " I paid $40 and then $2000 @12 Y292";

// let result = "";


// for (let i = 0; i <= str.length; i++) {
//   let ch = str[i];

//   if (ch >= 0 && ch <= 9) {

//     let j = i - 1;
//     if (str[j] === "$" || str[j] === "Y" || str[j] === "@"  ) {
//       result += str[j]
//     }
//     result = result + ch
//   }
// }



// let i = 1;


// while (i <= 20) {
//   console.log(i);
//   i++
// }




// let i = 1;

// while (i <= 50) {
//   if (i % 2 === 0) {
//     console.log(i);
//   }
//   i++
// }



// let str = 'webbrain academy'


// let result = '';

// let i = 0;


// while (i < str.length) {
//   let ch = str[i]

//   if (ch !== "a" && ch !== "o" && ch !== "u" && ch !== "i" && ch !== "e") {
//     result = result + ch
//   }
//   i++
//   console.log(result);
// }



// let str = 'webbr6363ain';
// let num = ''

// let i = 0;

// while (i <= str.length) {
//   let ch = str[i];

//   if (ch >= 0 || ch <= 9) {
//     num += ch
//   }
//   i++

// }
// console.log(num);


// let str = 'web brain academyga xush kelibsiz';

// let space = 0;
// let i = 0

// while (i <= str.length) {
//   if (str[i] === " ") {
//     space++

//   }
//   i++
// }

// console.log(space);


//  Teskari soz chiqarish



// let str = 'webbrain';

// let result = '';

// let i = str.length - 1;


// while (i >= 0) {
//   result += str[i]
//   i--;
// }

// console.log(result);


// let str = "webbrain";

// let result = "";

// for (i = str.length - 1; i >= 0; i--) {
//   result += str[i]
// }

// console.log(result);


//  Raqamlar ichida eng kattasini topish


// let str = '88297420';
// let i = 1

// let max = str[1];

// while (i < str.length) {
//   if (max < str[i]) {
//     max = str[i]

//   }
//   i++
// }

// console.log(max);



// let str = 'web1234brain567 academy';

// let sum = 0;

// let i = 0;

// while (i < str.length) {
//   let ch = str[i]

//   if (ch >= 0 || ch <= 9) {
//     sum += Number(ch)
//   }
//   i++
// }

// console.log(sum);



// m);let str = "web123brain456academy87";

// let sum = 0;

// for (i = 0; i <= str.length; i++) {
//   let ch = str[i]
//   if (ch >= 0 || ch <= 9) {
//     sum += Number(ch)
//   }
// }
// console.log(su



// let num = 1234;

// let sum = 0;

// for (; num > 0;) {
//   let last = num % 10;
//   sum += last;
//   num = Math.floor(num / 10);

// }

// console.log(sum);


// console.log(a);

// salom