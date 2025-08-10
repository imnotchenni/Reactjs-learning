import { calBMI, getBMI } from "./utils.js";

document.getElementById("CalculateBtn").addEventListener("click", () => {
  const weight = parseFloat(document.getElementById("weight").value);
  const height = parseFloat(document.getElementById("height").value);

  if (!weight || !height) {
    alert("Vui lòng nhập lại chiều cao và cân nặng");
    return;
  }

  const BMI = calBMI(weight, height);
  const status = getBMI(BMI);

  document.getElementById("result").innerHTML = `
    <p><strong>BMI:</strong> ${BMI}</p>
    <p><strong>Trạng thái:</strong> ${status}</p>
  `;
});
