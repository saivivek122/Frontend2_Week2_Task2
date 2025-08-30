let email=document.getElementById("email");
let password=document.getElementById("password");
let emailMessage=document.getElementById("emailMessage");
let passwordMessage=document.getElementById("passwordMessage");
let form=document.getElementById("form")
let submitButton=document.getElementById("submit");
let confirmationWindow=document.getElementById("confirmationWindow");
let userEmail=document.getElementById("userEmail");
let userPassword=document.getElementById("userPassword");
let okButton=document.getElementById("ok");



function onChange(event){
    event.preventDefault();
    let emailValid=false;
    let passwordValid=false;
    let emailValue=email.value;
    if(!emailValue.includes("@") || !emailValue.includes(".")  || emailValue.length<3){
       emailMessage.textContent="Make sure email is more than 3 characters and has @ and a."
       emailMessage.style.color="red"
    }
    else{
        emailMessage.textContent="email looks good"
        emailMessage.style.color="green"
        emailValid=true
    }
    
    if(password.value.length<8){
        passwordMessage.textContent="Make sure password is more than 8 characters"
        passwordMessage.style.color="red"
    }
    else{
        passwordMessage.textContent=""
        passwordValid=true;
    }

    if(emailValid && passwordValid){
        passwordMessage.textContent="All good to go!"
        passwordMessage.style.color="green"
    }

    
}


function showDetails(event){
    event.preventDefault()
    confirmationWindow.style.display="block"
    form.style.opacity="0.5"
    userEmail.textContent=`Email : ${email.value}`;
    userPassword.textContent=`Password : ${password.value}`;

}
function alertMessage(){
    alert("successful signup!")
    confirmationWindow.style.display="none";
    form.style.opacity="1"
    email.value=""
    password.value=""
    passwordMessage.textContent=""
    emailMessage.textContent=""
}


email.addEventListener("input",onChange)
password.addEventListener("input",onChange)
submitButton.addEventListener("click",showDetails)
okButton.addEventListener("click",alertMessage)