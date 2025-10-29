const firstnameInput = document.getElementById("firstnameInput")
const lastnameInput = document.getElementById("lastnameInput")
const emailInput = document.getElementById("emailInput")
const passwordInput = document.getElementById("passwordInput")


const submitBtn = document.getElementById("submitBtn")


submitBtn.addEventListener("click",(e)=>{
    e.preventDefault();

    const user = {
        firstname:firstnameInput.value,
        lastname:lastnameInput.value,
        email:emailInput.value,
        password:passwordInput.value
    }
    console.log(user);
    
})

const eyeOpen = document.getElementById("eyeOpen")
const eyeOff = document.getElementById("eyeOff")
const passwordbtn = document.getElementById("passwordbtn")

passwordbtn.addEventListener("click",(e)=>
{
    e.preventDefault();
    eyeOff.classList.toggle('hidden')
    eyeOpen.classList.toggle('hidden');

    

    passwordInput.setAttribute("type",eyeOpen.classList.contains('hidden') ?"password":"text")


    
})
