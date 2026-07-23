let str1 = prompt("String daxil edin:");

console.log("Uzunluq:", str1.length);

///////////////////////////

let str2 = prompt("String daxil edin:");

if (str2.includes("e")) {

  console.log("Stringde 'e' herfi var");

} else {
  console.log("Stringde 'e' herfi yoxdur");
}


///////////////////////////


let str3 = prompt("String daxil edin:");

if (str3.startsWith("code")) {

  console.log("String 'code' sozu ile baslayir");

} else {
  console.log("String 'code' sozu ile baslamir");
}


///////////////////////////

let str4 = prompt("String daxil edin:");

if (str4.endsWith("code")) {

  console.log("String 'code' sozu ile bitir");

} else {

  console.log("String 'code' sozu ile bitmir");

}


///////////////////////////

let str5 = prompt("String daxil edin:");

let result = str5.replaceAll("t", "####");

console.log("Netice:", result);