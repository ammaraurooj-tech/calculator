// const display = document.getElementById('display');
// const buttons = document.querySelectorAll('.btn, .action, .res_action');

// let expression = '';

// buttons.forEach(button => {
//   button.addEventListener('click', () => {
//     let value = button.textContent.trim();

//     // Handle clear
//     if (value === 'C') {
//       expression = '';
//       display.textContent = '0';
//       return;
//     }

//     // Handle equals
//     if (value === '=') {
//       if (expression !== '') {
//         try {
//           // Evaluate the expression
//           // eslint-disable-next-line no-eval
//           let result = eval(expression);
//           display.textContent = expression + '=' + result;
//           expression = '' + result;
//         } catch (e) {
//           display.textContent = 'Error';
//           expression = '';
//         }
//       }
//       return;
//     }

//     // For all other buttons (numbers, operators, dot, %)
//     expression += value;
//     display.textContent = expression;
//   });
// });

const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn , .action, .res_action");

let expression = "";

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    let value = button.textContent.trim();

    //handle clear
    if (value === "C") {
      expression = "";
      display.textContent = "0";
      return;
    }
    //Handle equal

    if (value === "="){

        if (expression !== "") {
        try {
let result = eval(expression);
display.textContent = expression + '=' + result;
expression = '' + result;


        } catch (err) {
display.textContent = 'Error';
  expression = '';

        }
      }
      return;
    }

    expression += value;
    display.textContent = expression;
    
  });
});
