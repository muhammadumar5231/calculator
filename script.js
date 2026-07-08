
let input = document.getElementById("result");
let numbers = document.querySelectorAll(".btnnumber");
let addbtn = document.querySelector(".btnadd");
let subtractbtn = document.querySelector(".btnsubtract");
let multiplybtn = document.querySelector(".btnmultiply");
let dividebtn = document.querySelector(".btndivide");
let percentbtn = document.querySelector(".btnpercent");
let equalbtn = document.querySelector(".btnequal");
let clearbtn = document.querySelector(".btnclear");
let deletebtn = document.querySelector(".btndelete");

numbers.forEach(function(btn) {
    btn.addEventListener("click", function() {
        input.value += btn.innerText;
    });
});

addbtn.addEventListener("click", function() {
    input.value += "+";
});

subtractbtn.addEventListener("click", function() {
    input.value += "-";
});

multiplybtn.addEventListener("click", function() {
    input.value += "*";
});

dividebtn.addEventListener("click", function() {
    input.value += "/";
});

percentbtn.addEventListener("click", function() {
    input.value += "%";
});


equalbtn.addEventListener("click", function() {
    try {
        input.value = eval(input.value);
    } catch {
        input.value = "Error";
    }
});

clearbtn.addEventListener("click", function() {
    input.value = "";
});

deletebtn.addEventListener("click", function() {
    input.value = input.value.slice(0, -1);
});