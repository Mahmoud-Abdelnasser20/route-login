var signUpNameInput = document.getElementById('signupName');
var signUpEmailInput = document.getElementById('signupEmail');
var signUpPasswordInput = document.getElementById('signupPassword');

var signInEmailInput = document.getElementById('signinEmail');
var signInPasswordInput = document.getElementById('signinPassword');

var warningText = document.getElementById('exists');
var welcomeText = document.getElementById('welcomeText');

var isLoggedIn = localStorage.getItem('isLoggedIn');

var accountList = [];
if (localStorage.getItem('account') != null) {
    accountList = JSON.parse(localStorage.getItem('account'));
}

function addAccount() {
    var account = {
        name: signUpNameInput.value.trim(),
        email: signUpEmailInput.value.trim(),
        password: signUpPasswordInput.value.trim()
    }

    var duplicate = accountList.some(function (account) {
        return account.email === signUpEmailInput.value.trim();
    })

    if (!nameValidate(account.name)) {
        warningText.textContent = "Name Must Only Contain Letters from A-Z or Numbers or an Underline (_) or a Dash (-)";
        warningText.setAttribute('class', 'text-danger');
    } else if (!emailValidate(account.email)) {
        warningText.textContent = "Invalid E-Mail!";
        warningText.setAttribute('class', 'text-danger');
    } else {
        if (duplicate) {
            exists.innerHTML = `<span class="text-danger">This E-Mail Already Exists!</span>`;
        } else {
            accountList.push(account);
            localStorage.setItem('account', JSON.stringify(accountList));
            warningText.textContent = "Successfully Created The Account! Redirecting to Login Page Soon.";
            warningText.setAttribute('class', 'text-success');
            setTimeout(goLogin, 5000);
        }
    }

    clearform();

}

function nameValidate(name) {
    var nameRegex = /^[A-Za-z0-9_-]{3,15}$/;
    if (nameRegex.test(name)) {
        return true;
    } else {
        return false;
    }
}

function emailValidate(email) {
    var emailRegex = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/;
    if (emailRegex.test(email)) {
        return true;
    } else {
        return false;
    }
}



function checkAccount() {
    var account = {
        email: signInEmailInput.value.trim(),
        password: signInPasswordInput.value.trim()
    }
    var loggedUser = accountList.find(function(account) {
        return account.email === signInEmailInput.value.trim();
    });

    var emailCheck = accountList.some(function(account){
        return account.email === signInEmailInput.value.trim();
    });
    var passwordCheck = accountList.some(function(account){
        return account.password === signInPasswordInput.value.trim();
    });

    if(!emailCheck){
        warningText.textContent = "Incorrect E-Mail!";
        warningText.setAttribute('class','text-danger');
    } else if(!passwordCheck){
        warningText.textContent = "Incorrect Password!";
        warningText.setAttribute('class','text-danger');
    // Logs in if the login info is valid
    } else {
        localStorage.setItem('isLoggedIn','true');
        localStorage.setItem('loggedUser',JSON.stringify(loggedUser));

        window.location.href = "pages/welcome.html";
    }


}

function displayWelcome(){
    var userData = JSON.parse(localStorage.getItem('loggedUser'));

    if(userData && userData.name){
        welcomeText.textContent = "Welcome " + userData.name + "!";
    } else {
        welcomeText.textContent = "Welcome!";
    }
}

function checkLogin(){
    if(isLoggedIn != 'true'){
        window.location.href = "../index.html";
    }
}

function logOut(){
    localStorage.setItem('isLoggedIn','false');
    localStorage.removeItem('loggedUser');
}

function goLogin() {
    window.location.href = "../index.html";
}

function clearform() {
    signUpEmailInput.value = null;
    signUpNameInput.value = null;
    signUpPasswordInput.value = null;
}