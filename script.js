// Tabs
const loginTab = document.getElementById("loginTab");
const signupTab = document.getElementById("signupTab");
const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");

loginTab.onclick = () => {
    loginForm.classList.remove("hide");
    signupForm.classList.add("hide");
    loginTab.classList.add("active");
    signupTab.classList.remove("active");
};

signupTab.onclick = () => {
    signupForm.classList.remove("hide");
    loginForm.classList.add("hide");
    signupTab.classList.add("active");
    loginTab.classList.remove("active");
};

// Password Strength
const pwd = document.getElementById("password");
const strengthBar = document.getElementById("strength-bar");

pwd.addEventListener("input", () => {
    let value = pwd.value;
    let strength = 0;

    if (value.match(/[a-z]/)) strength++;
    if (value.match(/[A-Z]/)) strength++;
    if (value.match(/[0-9]/)) strength++;
    if (value.match(/[@$!%*?&#]/)) strength++;
    if (value.length >= 8) strength++;

    strengthBar.style.width = strength * 20 + "%";

    if (strength <= 2) strengthBar.style.background = "red";
    else if (strength === 3) strengthBar.style.background = "orange";
    else strengthBar.style.background = "green";
});
