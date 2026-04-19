//variable section
const C = document.getElementById('celcius');
const F = document.getElementById('fahrenheit');
const K = document.getElementById('kelvin');
 document.getElementById('convert.time').style.display = 'none';

 const min = document.getElementById('minutes');
 const sec = document.getElementById('seconds');
 const hou = document.getElementById('hours');
 const day = document.getElementById('days');
 const wee = document.getElementById('weeks');

//temperature section
function CEL(i) {
    i = parseFloat(i);
    F.value = (i * 9/5)+32 ;
    K.value = i + 273.15 ;
     if (K.value === "") {
        K.value = 'insert number'
    };
}

function FAH(i) {
    i = parseFloat(i);
C.value = (i-32)*5/9;
K.value = (i-32)*5/9+273.15;
}

function KEL(i) {
    i = parseFloat(i);
    F.value = (i-273.15)*9/5+32;
    C.value = i - 273.15;
}

    


//menu section

function TIME() {
    document.getElementById('convert.time').style.display = 'block';
    document.getElementById('convert').style.display = 'none';
    document.getElementById('up').style.display = 'none';
    document.getElementById('CALC').style.display = 'none';
}

function MENU() {
     document.getElementById('up').style.display = 'block';
}

function TEMP() {
 document.getElementById('convert.time').style.display = 'none';
document.getElementById('convert').style.display = 'block';
document.getElementById('up').style.display = 'none';
document.getElementById('CALC').style.display = 'none';
}

function CAL() {
document.getElementById('CALC').style.display = 'block';
document.getElementById('convert.time').style.display = 'none';
    document.getElementById('convert').style.display = 'none';
    document.getElementById('up').style.display = 'none';
}


//calculator section
function PRESS(value) {
document.getElementById('display').value += value;
}

function CLEAR() {
    document.getElementById('display').value = '';
}

function EQUAL() {
    try{
        document.getElementById('display').value = eval(document.getElementById('display').value);
    } catch{
        document.getElementById('display').value = 'FUCK YOU';
    }
}

function DEL()  {
 document.getElementById('display').value = document.getElementById('display').value.slice(0,-1)
}

//time section
function SECONDS(a) {
    a = parseFloat(a);

    min.value = a / 60;
    hou.value = a / 3600;
    day.value = a / 86400;
    wee.value = a / 604800;

}

function MINUTES(a) {
    a = parseFloat(a);

    sec.value = a * 60;
    hou.value = a / 60;
    day.value = a / 1440;
    wee.value = a / 10080;
}

function HOURS(a) {
    a = parseFloat(a);

    sec.value = a * 3600;
    min.value = a * 60;
    day.value = a / 24;
    wee.value = a / 168;
}


function DAYS(a) {
    a = parseFloat(a);

    sec.value = a * 86400;
    min.value = a * 1440;
    hou.value = a * 24;
    wee.value = a / 7;
}

function WEEKS(a) {
     a = parseFloat(a);

    sec.value = a * 604800;
    min.value = a * 10080;
    hou.value = a * 168;
    day.value = a * 7;
}

