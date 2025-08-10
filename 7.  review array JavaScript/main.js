// array mảng - một dạng đặc biệt của object
// được thiết kế nhằm lưu trữ giá trị theo thứ tự và truy cập bằng chỉ số (index) , bắt đầu từ 0

// 1. tạo mảng : được tạp bằng dấu ngoặc hoặc vuông
// còn có thể tạo bằng constructor (tham khảo )

const fruit = ["orange", "mango", "apple"];
console.log(typeof fruit);
console.log(fruit);

// truy cập các phần tử của mảng
console.log(fruit[0]);
console.log(fruit[1]);
console.log(fruit[2]);

// mảng lồng nhau và các kiểu dữ liệu trong mảng
// mảng có thể chứa bất kì loại dữ liệu nào - chuỗi , số , đối tượng , các mảng khác

const mang = [1, "hello", true, null, [1, 2, 3]];
// truy cập mảng lồng nhau
console.log(mang[4][0]);

// một số phương thức thường dùng
// 1. push() ; thêm phần tử vào cuối mảng
fruit.push("watermelon");
console.log(fruit);

// 2 . map(): map sẽ duyệt qua từng phần tử của mảng , tạo mảng mới từ mảng cũ
const so = [1, 2, 3, 4, 5];
console.log(so);
const so2 = so.map((item) => item * 2);
console.log(so2);

// biến đổi phần tử của mảng thành đối tượng mới
const so3 = so.map((item) => ({ so: item }));
console.log(so3);

// 3.  findIndex : kiểm tra vị trí của phần tử có tồn tại không
const kq = fruit.findIndex((item) => {
  return item === "orange";
});
console.log(kq);
