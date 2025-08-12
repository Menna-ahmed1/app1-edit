let username = document.getElementById('username')
let password = document.getElementById('password')
let loginBtn = document.getElementById('sign-in')

let getUserName = localStorage.getItem("username")
let getPassword = localStorage.getItem("password")

loginBtn.addEventListener('click' , (e) =>{
    e.preventDefault()
    if(username.value == "" || password.value == ""){
     Swal.fire({
  title: "wait...",
  text: "فين نفس البيانات برضه",
  icon: "question"
});
    }else{
        if(getUserName.trim() === username.value.trim() && getPassword === password.value){
            setTimeout(() => {
                window.location = "index.html"
            } , 1000)
        }else{
            Swal.fire({
  title: "something wrong...",
  text: "user name OR password is wrong",
  icon: "error"
});
        }
    }
})
// ////////////////////////////////////////////////////////

let show = document.getElementById('show')
show.addEventListener('click' , () =>{
    password.type = show.checked ? "text" : "password"
})