function darkmode() {
   document.getElementById("bdy").style="background-color : black ; color : red ;";
}
function lightmode() {
   document.getElementById("bdy").style="background-color : white ; color : yellow ;";
}

function ar(){
   document.getElementById('hea1').innerHTML="مرحبا";
}
function en(){
   document.getElementById('hea1').innerHTML="Welcome to you";
}
function run(){

     var user_n = document.getElementById("user_name").value;
     var pass_w = document.getElementById("pass_word").value;
     
     if (user_n == "abd" && pass_w == 123) {
        document.write("welcome " , user_n);
     } else {
        document.write("Errrrrorrrrree")
     }
}