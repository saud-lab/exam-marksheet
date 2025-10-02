var userName = prompt("Enter your Name")
if(!isNaN(userName)){
    alert("Enter your name string formate")
}else if (userName == ""){
    alert("Enter your name first")
} else{
var FatherName = prompt("Enter your Father Name")
if(!isNaN(FatherName)){
    alert("Enter your father name string formate")
}else if (FatherName==""){
    alert("Enter your father name first")
}else{
var SurName = prompt("Enter your surName")
if(!isNaN(SurName)){
    alert("Enter your surName string formate")
}else if (SurName==""){
    alert("Enter your surName name first")
}else{
var district = prompt("Enter your District");
if (!isNaN(district)){
    alert("Enter your district string formate")
}var engMarks = +prompt ("Enter your English marks");
if(isNaN(engMarks)) {
  alert ("Enter marks in numbers");
  } else if (engMarks == ""){
    alert ("enter english marks first");
  }else if (engMarks < 0 ){
     alert ("marks should be greater than zero or equal ");
  }else if (engMarks > 100){
    alert ("marks should be less than or equal to 100");
  }else if (engMarks >= 0 && engMarks <= 100){
  var urduMarks = +prompt ("Enter your urdu marks");
  if(isNaN(urduMarks)){
    alert ("enter marks in numbers")
  }else if (urduMarks == ""){
    alert ("enter urdu marks first")
  }else if (urduMarks < 0){
      alert ("marks should be greater than zero or equal ");
  }else if (engMarks > 100){
    alert ("marks should be less than or equal to 100");
  } else {
    var mathMarks = +prompt ("Enter Math marks");
  if(isNaN(mathMarks)){
    alert ("enter marks in numbers")
  }else if (mathMarks == ""){
    alert ("enter math marks first")
  }else if (mathMarks < 0){
      alert ("marks should be greater than zero or equal ");
  }else if (mathMarks > 100){
    alert ("marks should be less than or equal to 100");
  } else {
    var physics = +prompt ("Enter physics marks");
  if(isNaN(physics)){
    alert ("enter marks in numbers")
  }else if (physics == ""){
    alert ("enter physics marks first")
  }else if (physics < 0){
      alert ("marks should be greater than zero or equal ");
  }else if (physics > 100){
    alert ("marks should be less than or equal to 100");
  }else{
    var chemistry = +prompt ("Enter chemistry marks");
  if(isNaN(chemistry)){
    alert ("enter marks in numbers")
  }else if (chemistry == ""){
    alert ("enter chemistry marks first")
  }else if (chemistry < 0){
      alert ("marks should be greater than zero or equal ");
  }else if (chemistry > 100){
    alert ("marks should be less than or equal to 100");
  }else {
     var islamiyat = +prompt ("Enter islamiyat marks");
  if(isNaN(islamiyat)){
    alert ("enter marks in numbers")
  }else if (islamiyat == ""){
    alert ("enter islamiyat marks first")
  }else if (islamiyat < 0){
      alert ("marks should be greater than zero or equal ");
  }else if (islamiyat > 100){
    alert ("marks should be less than or equal to 100");
  }else {
     var seatno = +prompt ("Enter your seat number");
  if(isNaN(seatno)){
    alert ("enter seatno in numbers")
  }else if (seatno == ""){
    alert ("enter seat number first")
  }else if (seatno < 0){
      alert ("enter seat number  ");
  }else if (seatno.length > 10000){
    alert ("enter seat number given requirments");
   } else {
     var group = prompt ("Enter your group");
   if(!isNaN(group)){
    alert ("enter a group");
  }else if (group == ""){
    alert ("enter group first");
  }else{
     var obtainedMarks = engMarks + urduMarks + mathMarks + physics + chemistry + islamiyat;
    var precentage = (obtainedMarks / 600) * 100 ;
    var grade = "";
    if (precentage >= 80 ){
      grade = "A"
    }else if (precentage >= 65  && precentage <= 79 ) {
      grade = "B"
    }else if (precentage >= 45  && precentage <= 69 ){
      grade = "C"
    }else{
     grade = "grade is f";
    }
    
      document.writeln
      (`
         <center>
<div class="container">
    <h1 class="h1">BOARD OF INTERMEDIATE & SECONDARY EDUCATION HYDERABAD SINDH</h1>
    <h3 class="h3">MARKS CERTIFICATE</h3>
    <p class="group">GROUP: ${group}</p>
      <p class="seatno"> SEAT NO: ${seatno}</p>
    </p>
      <strong>HIGHER SECONDARY CERTIFICATE PART1 ANNUAL EXAMINATION 2025</strong>
    <p>Held in the Month of December 2025</p>

    <p class="name">Name ${userName}</p>
      <p class="father">Father Name: ${FatherName}</p>
        <p class="cast">Surname: ${SurName}</p>
          <p class="institude">Institude:&nbsp;Govt college Hyderabad sindh</p>
            <p class="district">District : ${district}</p>
            <center>
            <table class="table" border="1">
        <thead>
            <tr>
            <th>SUBJECTS</th>
            <th>MAX MARKS</th>
            <th>OBTAIN MARKS</th>
            </tr>
            </thead>
                <tbody>
                  <tr>
                    <th>English</th>
                    <td align="center">100</td>
                    <td align="center">${engMarks}</td>
                  </tr>
                    
                    <tr>
                        <th>Urdu</th>
                        <td align="center">100</td>
                        <td align="center">${urduMarks}</td>
                    </tr>
                    <tr>
                        <th>Islamic studies</th>
                        <td align="center">100</td>
                        <td align="center">${islamiyat}</td>
                    </tr>
                    <tr>
                        <th>Physics</th>
                        <td align="center">100</td>
                        <td align="center">${physics}</td>
                    </tr>
                    <tr>
                        <th>chemistry</th>
                        <td align="center">100</td>
                        <td align="center">${chemistry}</td>
                    </tr>
                    <tr>
                        <th>Mathematics</th>
                        <td align="center">100</td>
                        <td align="center">${mathMarks}</td>
                    </tr>
                </tbody>
                <tfoot>
                    <th>TOTAL</th>
                    <td align="center">600</td>
                    <td align="center">${obtainedMarks}</td>
                </tfoot>
            </table>
            </center>

    <P class="result">Grade:${grade}</P>
     <P class="precentage">Precentage: ${precentage}</P>
     <P class="date">DATE: 20-12-2025</P>

       <pre>





     </pre>
   
    <footer>
      <div class="footer">
      <p align="left" class="cer">CERTIFICATE#</p>
      <p align="left" class="num">234567</p>
      <img src="./sign1.png" alt="">
      <p>prepared by :</p><br>
       <img src="./sign2.png" alt="">
      <p>Checked by :</p><br>
       <img src="./sign3.png" alt="">
      <p>Controler of Examinations :</p>
      </div>
    </footer>
   </div>
    </center>
        
        `);
      };
     };
    };
};
       };
     };
  };
};
};
};
};

