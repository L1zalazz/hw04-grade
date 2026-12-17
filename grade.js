// grade.js - grade for a score from 0 to 100

function evaluateGrade(score) {
  let grade;

  if (score >= 91) {
    grade = "A";
  } else if (score >= 81) {
    grade = "B";
  } else if (score >= 71) {
    grade = "C";
  } else if (score >= 61) {
    grade = "D";
  } else if (score >= 51) {
    grade = "E";
  } else {
    grade = "F";
  }

  const status = score >= 51 ? "passed" : "not passed";

  let message;
  switch (grade) {
    case "A":
      message = "Excellent work!";
      break;
    case "B":
      message = "Very good result!";
      break;
    case "C":
      message = "Good job, keep going.";
      break;
    case "D":
      message = "Satisfactory, room to improve.";
      break;
    case "E":
      message = "Barely passed, review the material.";
      break;
    case "F":
      message = "Failed, try again next time.";
      break;
    default:
      message = "Invalid grade.";
      break;
  }

  console.log(`Score: ${score} | Grade: ${grade} | Status: ${status} | Message: ${message}`);
}

const boundaryScores = [0, 50, 51, 91, 100];
for (const score of boundaryScores) {
  evaluateGrade(score);
}
