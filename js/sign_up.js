function toggle(id){
  let x=document.getElementById(id);
  x.type = x.type==="password" ? "text" : "password";
}

function signup(){

  let user = name.value.trim();
  let mail = email.value.trim();
  let ctry = country.value;
  let game = fav.value.trim();
  let pw = pass.value;
  let cpw = cpass.value;

  if(!user || !mail || !ctry || !game || !pw || !cpw){
    show("❌ Fill all fields","danger");
    return;
  }

  if(pw.length < 4){
    show("❌ Password min 4 chars","danger");
    return;
  }

  if(pw !== cpw){
    show("❌ Passwords do not match","danger");
    return;
  }

  if(!terms.checked){
    show("❌ Accept terms","danger");
    return;
  }

  let account = {
    name:user,
    email:mail,
    country:ctry,
    fav:game,
    pass:pw
  };

  localStorage.setItem("user", JSON.stringify(account));

  show("✅ Account created! Redirecting...","success");

  setTimeout(()=>{
    window.location="login.html";
  },1200);
}

function show(text,type){
  msg.innerHTML=text;
  msg.className="text-"+type;
}

function exitPage(){
  window.location="index.html";
}