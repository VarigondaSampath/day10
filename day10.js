// prac higher order function
// function add(num1, num2, hw) {
//   let result = num1 + num2;
//   return hw(result);
// }
// function display(dp) {
//   console.log(dp);
// }
// add(1, 2, display);

// function even(num3, prac2) {
//   let result2 = num3 * 4;
//   return prac2(result2);
// }
// function display2(dp2) {
//   console.log(dp2);
// }
// even(2, display2);

// prac call back

// function callbackf1(callbacks) {
//   let name = "sampath";
//   callbacks(name);
// }
// function calldisplay(f) {
//   console.log(f);
// }
// callbackf1(calldisplay);

// function fun3(num4, call1) {
//   let result3 = num4 * 5;
//   call1(result3);
// }
// function display3(k) {
//   console.log(k);
// }
// fun3(5, display3);

// synchronous function

// function movieselect() {
//   console.log("movie selected");
// }

// function seatselect() {
//   console.log("Seat selected");
// }

// function pay() {
//   console.log("Payment done");
// }

// function orderstatus() {
//   console.log("Booking done");
// }

// movieselect();
// seatselect();
// pay();
// orderstatus();

// Asynchronous
// function movieselect(callback) {
//   setTimeout(() => {
//     console.log("Movie selected");
//     callback();
//   }, 2000);
// }

// function seatselect(callback) {
//   setTimeout(() => {
//     console.log("Seat selected");
//     callback();
//   }, 2000);
// }

// function pay(callback) {
//   setTimeout(() => {
//     console.log("Payment done");
//     callback();
//   }, 3000);
// }

// function orderstatus() {
//   setTimeout(() => {
//     console.log("Booking done");
//   }, 2000);
// }

// movieselect(() => {
//   seatselect(() => {
//     pay(() => {
//       orderstatus();
//     });
//   });
// });

//Promises

// let promise = new Promise((resolve, reject) => {
//   let status = false;
//   if (status) {
//     resolve("You are payment is sucess");
//   } else {
//     reject("Not sucess");
//   }
// });
// promise
//   .then((Data) => {
//     console.log(Data);
//   })
//   .catch((error) => {
//     console.log(error);
//   });

// function step1() {
//   let isonline = true;
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       if (isonline) {
//         resolve();
//         console.log("moive selected");
//       } else {
//         reject();
//         console.log("check you are connection");
//       }
//     }, 2000);
//   });
// }

// function step2() {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       resolve();
//       console.log("seat selected");
//     }, 2000);
//   });
// }

// function step3() {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       console.log("pay ment done");
//     }, 2000);
//   });
// }

// step1()
//   .then(step2)
//   .then(step3)
//   .catch(() => {
//     console.log("data not ");
//   });

// Password Validation task
function Passwordvalidation(Password) {
  return new Promise((resolve, reject) => {
    setTimeout(function fl() {
      if (Password.lenghth >= 8) {
        resolve();
        console.log("Ok");
      } else {
        reject();
        console.log("Not ok");
      }
    }, 10000);
  });
}
Passwordvalidation("1234567")
  .then()
  .catch(() => {});

function votecheck(age) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (age >= 18) {
        resolve("You can Vote");
      } else {
        reject("Not albe to vote");
      }
    }, 2000);
  });
}

votecheck(10)
  .then((datas) => {
    console.log(datas);
  })
  .catch((errors) => {
    console.log(errors);
  });
