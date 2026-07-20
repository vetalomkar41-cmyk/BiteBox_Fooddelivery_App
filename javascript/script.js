function login(event){
    event.preventDefault();
    const email="User@gmail.com";
    const password ="user123";

    const uemail= document.getElementById("username").value;
    const upassword= document.getElementById("password").value;
    const Error= document.getElementById("Error");


    if (email ===uemail && password=== upassword){
        alert("Login Succesful");
        window.location.href ="/BitexBox/Bitebox.html";
    }
    else{
        alert("invalid email or password");
        Error.innearText = "invalid email or password.";
    }

    
}

function TooglePassword(){
        let passwordInput = document.getElementById("password");

        if(passwordInput.type === "password"){
            passwordInput.type = "text";
        } else{
            passwordInput.type = "password";
        }
    }
    
 function ToggleMenu() {
    let menu = document.getElementById("navMenu");
    let icon = document.getElementById("menuIcon");

    let isOpen = menu.classList.toggle("show");

    if (isOpen) {
        icon.classList.remove("fa-bars");
        icon.classList.add("fa-xmark");
    } else {
        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");
    }
}

