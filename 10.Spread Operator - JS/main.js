// spread operator với mảng
// danh sách sở thich hiện tại
let hobby = ["read book", "listen to music "];

// sở thích mới muốn thêm
const hobbyNew = ["traveling", "watch movie"];

// cập nhật danh sách sở thích

hobby = [...hobby, "abc", hobbyNew];
console.log(hobby);

// spread operator với object
let user = {
  id: 1,
  name: "Nguyễn Văn A",
  email: "vana@gmail.com",
};

// thông tin cần update
const update = {
  address: "Ha noi",
  role: "admin",
};

// cập nhật thông tin người dùng
user = { ...update, ...user };
console.log(user);
