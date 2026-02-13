
let pwdInput = document.getElementById("password");
let result = document.getElementById("result");
let tips = document.getElementById("tips");
let strengthfill = document.getElementById("strength-fill");


pwdInput.addEventListener("input", function () {

    let pwd = pwdInput.value;
    let hasnumber = /\d/.test(pwd);
    let hasSymbol = /[!@#$%^&*]/.test(pwd);
    let hasUppercase = /[A-Z]/.test(pwd);

    if (pwd.length === 0) {
        result.innerHTML = "";
        tips.innerHTML = "";
        strengthfill.style.width = "0%";
        return;
    }


    if (pwd.length < 6) {
        result.innerHTML = "❌ Weak Password";
        result.style.color = "red";
        tips.innerHTML = "Use at least 8 characters.";
        strengthfill.style.width = "33%";
        strengthfill.style.background = "red";

    }

    else if (pwd.length >= 8 && hasnumber && hasSymbol && hasUppercase) {
        result.innerHTML = "✅ Strong Password";
        result.style.color = "lightgreen";
        tips.innerHTML = "Great! Strong password.";
        strengthfill.style.width = "100%";
        strengthfill.style.background = "lightgreen";

    }
    else {
        result.innerHTML = "⚠️ Medium Password";
        result.style.color = "orange";
        tips.innerHTML = "Add uppercase letters,bnumbers & symbols.";
        strengthfill.style.width = "66%";
        strengthfill.style.background = "orange";
    }
});
