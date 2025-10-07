function input_fild(data){
   var val=data.value;
   var ele=document.getElementById("emp_name");
    ele.innerText=val;
    if(ele.innerText.length<1){
    ele.innerText="Sandip das";
}
}

function input_fild1(data){
   var val=data.value;
   var ele=document.getElementById("em_role");
    ele.innerText=val;
    if(ele.innerText.length<1){
    ele.innerText="GRAPHIC & WEB DESIGNER";
}
}

function number1(data){
   var val=data.value;
   var ele=document.getElementById("number");
    ele.innerHTML='<i class="fa-solid fa-phone"></i>' + val;
    if(ele.innerText.length<1){
    ele.innerHTML='<i class="fa-solid fa-phone"></i>'+"+8801744836384";
}
}

function site_link(data){
   var val=data.value;
   var ele=document.getElementById("web");
    ele.innerHTML='<i class="fa-solid fa-globe"></i>' + val;
    if(ele.innerText.length<1){
    ele.innerHTML='<i class="fa-solid fa-globe"></i>'+"www.joeldawson.com";
}
}

function email(data){
   var val=data.value;
   var ele=document.getElementById("email");
    ele.innerHTML='<i class="fa-solid fa-envelope"></i>' + val;
    if(ele.innerText.length<1){
    ele.innerHTML='<i class="fa-solid fa-envelope"></i>'+"sandip.das@email.com";
}
}


