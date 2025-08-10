// OBJECT là gì
// được sử dụng để nhóm các giá trị lại với nhau
// chúng cho phép tổ chức dữ liệu dưới dạng cặp key-value
// trong đó key là tên thuộc tính/ value là giá trị tương ứng

const user = {
  name: "Lan",
  age: 23,
  "giới tính": "nữ",

  // phương thức
  xinChao() {
    console.log("xin chào bạn");
    console.log(this.age);
    return 1;
  },
};

console.log(user);
console.log(user.name);
console.log(user.age);
console.log(user["giới tính"]);
console.log(user.xinChao());

// class : nếu có quá nhiều object thì nên dùng class để dễ quản lí

class User {
  constructor(name, age) {
    (this.ten = name), (this.age = age);
  }
  xinChao() {
    console.log("xin chào bạn");
    console.log(this.age);
    return 1;
  }
}

const User1 = new User("Nam", 60);
console.log(User1.ten);
console.log(User1.age);
