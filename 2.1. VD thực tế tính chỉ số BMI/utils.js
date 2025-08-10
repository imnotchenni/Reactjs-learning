export const calBMI = (weight, height) => {
  return (weight / (height * height)).toFixed(2);
};

export const getBMI = (bmi) => {
  if (bmi < 18.5) return "Gầy";
  if (bmi < 25) return "Bình thường";
  if (bmi < 30) return "Thừa cân";
  return "Béo phì òi, giảm cân đi";
};
