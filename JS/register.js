let username = document.getElementById('username')
let email = document.getElementById('email')
let password = document.getElementById('password')
let regiserBtn = document.getElementById('sign-up')


regiserBtn.addEventListener('click' , (e) => {
    e.preventDefault()
    if(username.value == "" || email.value == "" || password.value == ""){
   Swal.fire({
  title: "wait...",
  text: "فين البيانات",
  icon: "question"
});
    }else{
        localStorage.setItem("username" , username.value)
        localStorage.setItem("email" , email.value)
        localStorage.setItem("password" , password.value)
        setTimeout( () =>{
           window.location = "login.html"
        } , 1000)
    }
})
//  console.log( localStorage.setItem("username" , username.value))
// /////////////////////////////////////////////////////////////////////////////////////////

let show = document.getElementById('show')
show.addEventListener('click' , () =>{
    password.type = show.checked ? "text" : "password"
})