//  Destructuring  là gì ?
// - cách sử dụng destructuring Array và Object
// 	- destructuring : là một tính năng quan trọng , cho phép trích xuất dữ liệu từ array / object
// 		+ Array : trích xuất dữ liệu dựa trên vị trí (index)
// 		+ Object : trích xuất dữ liệu dựa trên thuộc tính (property name)

// Destructuring Arrays
const userName = ["Anh", "Bình", "Huy"];
// lấy ra từng phần tử
const user1 = userName[0];
const user2 = userName[1];
const user3 = userName[2];
console.log(user1, user2, user3);

// khi dùng destructuring
const [user4, user5, user6] = userName;
console.log(user4, user5, user6);

// có thể bỏ qua phần tử không cần thiết bằng cách để dấu phẩy
const [, user7, user8] = userName;
console.log(user7);
console.log(user8);

// destructuring với giá trị mặc định, tránh defined dùng "tên"
const [user9, user10, user11, user12 = "default Name"] = userName;
console.log(user12);

// destructuring với rest parameter
// ... lấy các phần tử còn lại
const [user13, ...abc] = userName;
console.log(user13);
console.log(abc);

// Destructuring Object
//  Object : trích xuất dữ liệu dựa trên thuộc tính (property name)
// sử dụng cách thông thường
const user = {
  name: "toàn",
  age: 20,
};
// nếu muốn lấy ra các thuộc tính
const ten = user.name;
const tuoi = user.age;
console.log(ten);
console.log(tuoi);

//  khi sử dụng destructuring: tên biến phải trùng tên thuộc tính trong object
const { name, age } = user;
console.log(name);
console.log(age);

// đổi tên biến khi dùng destructuring Object
// dùng alias - tên bí danh
const { name: ten1, age: tuoi1 } = user;
console.log(ten1);
console.log(tuoi1);

// destructuring với giá trị mặc định, tránh defined dùng "tên"
const { name: ten2, age: tuoi2 } = user;
console.log(ten2);
console.log(tuoi2);
