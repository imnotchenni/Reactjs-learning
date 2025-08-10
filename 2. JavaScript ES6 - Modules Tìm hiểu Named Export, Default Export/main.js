//1.  lấy 1 phần tử cần thiết
// import { myVar } from "./named.js";
// console.log(myVar);

//2.  lấy 1 số phần tử cần thiết
// import { myFunction, myVar } from "./named.js";
// console.log(myVar);
// myFunction();

// 3.  lấy tất cả
import * as name from "./named.js";
console.log(name.myVar);
name.myFunction();
console.log(name.df2);

import df2, { myVar, myFunction } from "./named.js";
console.log(df2);

//4. import default
// import df from "./default.js";
// console.log(df);

import total from "./default.js";
console.log(total(4, 2));

// 5. đổi tên import
// 5.1 . import default : đặt tên tuỳ ý
import B from "./default.js";
console.log(total(2, 3));

// 5.2 . import name : đặt tên với as
import { myVar as tenMoi } from "./named.js";
console.log(tenMoi);
