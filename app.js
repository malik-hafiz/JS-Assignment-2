let count = 0;

  function counter(action) {
    switch (action) {
      case "increment":
        count++;
        break;

      case "decrement":
        count--;
        break;

      case "reset":
        count = 0;
        break;

      default:
        console.log("Invalid Action");
    }

    document.getElementById("count").innerText = count;
  }

    function login() {
      let user = document.getElementById("username").value;
      let pass = document.getElementById("password").value;

      if (user === "admin" && pass === "1234") {
        document.getElementById("loginMsg").innerText = "Login Successful";
      } else {
        document.getElementById("loginMsg").innerText = "Invalid Username or Password";
      }
    }
    function togglePassword() {
    let passField = document.getElementById("password");

    if (passField.type === "password") {
      passField.type = "text";
    } else {
      passField.type = "password";
    }
  }
    function checkNumber() {
      let n = document.getElementById("number").value;
      let result = "";

      result += (n % 2 === 0) ?
       "Even Number<br>":"Odd Number<br>";

      let isPrime = true;

      if (n <= 1) {
        isPrime = false;
      } else {
        for (let i = 2; i < n; i++) {
          if (n % i === 0) {
            isPrime = false;
            break;
          }
        }
      }

      result += isPrime ?
       "Prime Number" : "Not Prime Number";

      document.getElementById("numberResult").innerHTML = result;
    }

