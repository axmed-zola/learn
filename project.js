let students = [];

/* PAGE SWITCH */
function showPage(pageId){
  document.querySelectorAll("section").forEach(sec=>{
    sec.classList.remove("active");
  });
  document.getElementById(pageId).classList.add("active");
}

/* CAPITALIZE FUNCTION */
function capitalize(text){
  return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
}

/* REGISTER STUDENT */
function registerStudent(){
  let nameInput = document.getElementById("name");
  let idInput = document.getElementById("id");
  let uniInput = document.getElementById("university");
  let dept = document.getElementById("department").value;
  let msg = document.getElementById("message");

  let name = nameInput.value.trim();
  let id = idInput.value.trim();
  let uni = uniInput.value.trim();

  /* NAME VALIDATION */
  let nameRegex = /^[A-Za-z]{3,15}$/;
  if(!nameRegex.test(name)){
    msg.innerHTML = "<span style='color:red'>Name must be 3–15 letters only</span>";
    return;
  }

  /* ID VALIDATION */
  let idRegex = /^[A-Za-z][0-9]+$/;
  if(!idRegex.test(id)){
    msg.innerHTML = "<span style='color:red'>ID must start with a letter followed by numbers only</span>";
    return;
  }

  /* EMPTY CHECK */
  if(uni === "" || dept === ""){
    msg.innerHTML = "<span style='color:red'>All fields are required</span>";
    return;
  }

  /* CAPITALIZE */
  name = capitalize(name);
  uni = capitalize(uni);

  students.push({name,id,uni,dept});
  msg.innerHTML = "<span style='color:lightgreen'>Student registered successfully</span>";

  displayStudents();
  clearForm();
}

/* DISPLAY STUDENTS */
function displayStudents(){
  let list = document.getElementById("list");
  list.innerHTML="";
  students.forEach((s,i)=>{
    list.innerHTML += `
      <div class="student">
        <b>${i+1}. ${s.name}</b><br>
        ID: ${s.id}<br>
        University: ${s.uni}<br>
        Department: ${s.dept}
      </div>
    `;
  });
}

/* CLEAR FORM */
function clearForm(){
  document.getElementById("name").value="";
  document.getElementById("id").value="";
  document.getElementById("university").value="";
  document.getElementById("department").value="";
}

/* CONTACT */
function sendMessage(){
  document.getElementById("contactMsg").innerHTML =
    "<span style='color:lightgreen'>Message sent successfully</span>";
}