// 4.Review-function_JS
// khai báo hàm

// 1. Dùng declaration
// 1. khai báo : (function xinChao() {})
// 	1.1 . Function declaration - dùng từ khoá function (kb tường minh)
// 	- Cú pháp : function tên hàm (parameter) {
// 		// thân hàm
// 		// result something
// 		}

function xinChao() {
  console.log("xin chào");
}
xinChao();

function xinChao2(username) {
  console.log("xin chào bạn " + username);
}

function xinChao3(username = "No name") {
  console.log("xin chào bạn " + username);
}
xinChao3();

xinChao2("lan");
xinChao2();

function tich(a, b) {
  return a * b;
}
let kq = tich(4, 5);
console.log(kq);

// 1.2 . function expression - khai báo hàm rồi gán 1 biến
// 	- cú pháp : variable (let ten ) = function(parameter) {
// 		// thân hàm
// 		// result something
// 		}

let tong = function (a, b) {
  return a + b;
};
let kqTong = tong(5, 6);

console.log(kqTong);

//1.3 . Arrow function
console.log("arrow function");
// 1.3.1. trường hợp tổng quát . cú pháp
let ten_ham = (parameters) => {
  // thân hàm
  // return somẹthing
};

let multiplyAddArrow = (c, d) => {
  // thân hàm
  let product = c * d;
  let sum = c + d;
  return product + sum;
};

let kq3 = multiplyAddArrow(4, 5);
console.log(kq3);

// 1.3.2 . khi thân hàm chỉ có 1 lệnh duy nhất
let nhan = (a, b) => a * b;
let kq5 = nhan(4, 5);
console.log(kq5);

// khi trả về 1 đối tượng
let person = (ten, tuoi) => ({ "họ và tên ": ten, "hưởng thọ": tuoi });
console.log(person("Lan", 70));

// let person = (ten, tuoi) => {

//     { "họ và tên ": ten, "hưởng thọ": tuoi };
// };
// console.log(person("Lan", 70));
