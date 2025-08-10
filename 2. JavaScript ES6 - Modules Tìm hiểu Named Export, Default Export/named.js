//Cách 1 :  khai báo hàm biến class rồi mới export
// const myVar = 10;

// function myFunction() {
//   console.log("xin chào , đây là hàm");
// }

// export { myVar, myFunction };
// // lấy 1 phần tử cần thiết

// cách 2: export tại nơi khai báo
export const myVar = 100;
export function myFunction() {
  console.log("đây là hàm ");
}

// file có 1 export default
let df2 = "Đây là export 2";
export default df2;
