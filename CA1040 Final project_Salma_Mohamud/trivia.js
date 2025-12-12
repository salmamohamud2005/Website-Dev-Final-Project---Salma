function checkTrivia() {
   let score = 0;
   let total = 3;

   const q1 = document.getElementById("q1").value;
   const q2 = document.getElementById("q2").value;
   const q3 = document.getElementById("q3").value;

   // Question 1: main color of home kit
   if (q1 === "red") {
      score++;
   }

   // Question 2: home stadium
   if (q2 === "emirates") {
      score++;
   }

   // Question 3: Community Shields (correct = 17)
   if (q3 === "17") {
      score++;
   }

   const result = document.getElementById("triviaResult");

   if (score === 0) {
      result.textContent = "You scored 0 out of 3. Try again!";
   } else if (score === 1) {
      result.textContent = "You scored 1 out of 3. Keep learning about Arsenal!";
   } else if (score === 2) {
      result.textContent = "You scored 2 out of 3. Nice job!";
   } else {
      result.textContent = "You scored 3 out of 3. You are a true Arsenal fan!";
   }
}
