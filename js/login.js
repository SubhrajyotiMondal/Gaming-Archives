function togglePass(){
  let p = pass;
  p.type = p.type === "password" ? "text" : "password";
}

function login(){
  let saved = JSON.parse(localStorage.getItem("user"));

  if(!saved){
    msg.innerHTML="❌ No account found";
    msg.className="text-danger";
    return;
  }

  if(email.value===saved.email && pass.value===saved.pass){
    msg.innerHTML="✅ Login Success!";
    msg.className="text-success";
    setTimeout(()=>window.location="index.html",1000);
  } else {
    msg.innerHTML="❌ Wrong details";
    msg.className="text-danger";
  }
}

function exitPage(){
  window.location="./index.html";
}