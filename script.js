function checkPassword(){

    let password =
    document.getElementById("password").value;

    let length =
    password.length >= 8;

    let upper =
    /[A-Z]/.test(password);

    let lower =
    /[a-z]/.test(password);

    let number =
    /[0-9]/.test(password);

    let special =
    /[^A-Za-z0-9]/.test(password);

    let score = 0;

    if(length) score++;
    if(upper) score++;
    if(lower) score++;
    if(number) score++;
    if(special) score++;

    let result =
    document.getElementById("result");

    let strength = "";

    if(score <= 2){
        strength = "Weak";
    }
    else if(score <= 4){
        strength = "Medium";
    }
    else{
        strength = "Strong";
    }

    result.innerHTML =
    "Length (8+): " + (length ? "✔" : "✘") + "<br>" +
    "Uppercase: " + (upper ? "✔" : "✘") + "<br>" +
    "Lowercase: " + (lower ? "✔" : "✘") + "<br>" +
    "Number: " + (number ? "✔" : "✘") + "<br>" +
    "Special Character: " + (special ? "✔" : "✘") + "<br><br>" +
    "Password Strength: " + strength;
}

function showPassword(){

    let password =
    document.getElementById("password");

    if(password.type == "password"){
        password.type = "text";
    }
    else{
        password.type = "password";
    }
}