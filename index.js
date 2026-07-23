newFunction();

function newFunction() {

    let correctuser = "ashir123";      // 8 characters
    let correctpass = "Ashir@123";     // Valid password

    let butt = document.getElementById("button");

    butt.addEventListener("click", function () {

        let username = document.getElementById("username").value.trim();
        let pass = document.getElementById("password").value.trim();

        // Username validation
        if (username.length < 8) {
            alert("Username must be at least 8 characters long.");
            return;
        }

        // Password validation pick from any resource
        let passwordPattern =
            /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&.#])[A-Za-z\d@$!%*?&.#]{8,}$/;

        if (!passwordPattern.test(pass)) {
            alert("Password must be at least 8 characters and contain:\n\n" +
                  "- One uppercase letter\n" +
                  "- One lowercase letter\n" +
                  "- One number\n" +
                  "- One special symbol");
            return;
        }

        // Login check
        if (username === correctuser && pass === correctpass) {
            alert("Login Successfully");
        } else {
            alert("Wrong Username or Password");
        }

    });

}

