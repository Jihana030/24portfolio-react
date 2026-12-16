import React from "react";
import careerData from "../data/careerData";
function OlderTime() {
  const totalMonths = careerData.reduce((total, career) => {
    const start = new Date(career.start);
    const end = career.end ? new Date(career.end) : new Date();
    const months = (end.getFullYear() - start.getFullYear()) * 12 + (end.getMonth() - start.getMonth()) + 1;
    return total + months;
  }, 0);

  const year = Math.floor(totalMonths / 12);
  const month = totalMonths % 12;

  return (
    <span>
      (총 {year}년 {month}개월)
    </span>
  );
}

export default OlderTime;
