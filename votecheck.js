const ageInput = document.getElementById("age");
const btn = document.getElementById("checkBtn");
const result = document.getElementById("result");

function checkAge(age) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (age === "") {
        reject("Please enter your age");
      } else if (Number(age) >= 18) {
        resolve("✅ Eligible to Vote");
      } else {
        reject("❌ Not Eligible to Vote");
      }
    }, 1000);
  });
}

btn.addEventListener("click", () => {
  let age = ageInput.value;

  result.textContent = "Checking...";

  checkAge(age)
    .then((message) => {
      result.textContent = message;
      console.log(message);
    })
    .catch((error) => {
      result.textContent = error;
      console.log(error);
      result.style.color = "Red";
    });
});
