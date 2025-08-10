// ví dụ 1 :
// không dùng destructuring

const user = {
  name: "Anh",
  age: 20,
};
function sayHello(user) {
  console.log(`Hello ${user.name}, your age is ${user.age}`);
}
sayHello(user);

// nếu dùng destructuring

const user1 = {
  name: "Anh",
  age: 20,
};
function sayHello1({ name, age }) {
  console.log(`Hello ${name}, your age is ${age}`);
}

function showInfo({ name = "Unknown", age = 18 }) {
  console.log(`Hello ${name}, your age is ${age}`);
}

showInfo({});

const student = {
  id: 1,
  name: "Mai",
  contact: {
    email: "mai12@gmail.com",
    phone: "012334556676",
  },
};
function displayContact({ id, name, contact: { email, phone } }) {
  console.log(`${name}'s email is ${email} and phone is ${phone} and ${id}`);
}

displayContact(student);

// Bài 1: Tách thông tin cơ bản
const user2 = {
  name: "An",
  age: 21,
};

function printShowInfo({ name, age }) {
  console.log(`My name is ${name} and ${age} years old`);
}
printShowInfo(user2);

// 🧩 Bài 2: Thêm giá trị mặc định

const user3 = {
  name: "Bình",
  age: 30,
};

function greetUser({ name = "Linh", age = 25 }) {
  console.log(`Hello ${name}, your age is ${age}`);
}

// Trường hợp 1: Truyền đối tượng rỗng ⇒ dùng giá trị mặc định
greetUser({});

// Trường hợp 2: Truyền user3 ⇒ dùng dữ liệu thật
greetUser(user3);
