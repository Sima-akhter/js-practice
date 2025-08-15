
//********even Number
function evenNumber(){
    var a;
    for(a=1; a<=10; a++){
        if(a%2==0){
            document.write(a, '<br>');
        }
    }
}
evenNumber();

document.write('<br>');
document.write('<br>');

//------odd Number-----
function oddNumber(){
    var a;
    for(a=1; a<=10; a++){
        if(a%2==1){
            document.write(a, '<br>');
        }
    }
}
oddNumber();

document.write('<br>');
document.write('<br>');
document.write('<br>');

//***********Object In js************
var car = {
    name : 'BMW',
    color : 'White',
    model : 'Aventador'
}
document.getElementById('car').innerHTML=car.name;

//************* Scop in js *************
var a = 550;
var b = 706;
function coolFunction(){
    document.write(a*b);
}
coolFunction();

document.write('<br>',a+b);
document.write('<br>', a-b);
document.write('<br>', a/b);

document.write('<br>');
document.write('<br>');
document.write('<br>');
document.write('<br>');

//********* student result ************/
var result = 70;
 if(result >= 33 && result <= 40){
    document.write('You have D');
}else if(result >= 40 && result <= 50){
    document.write('You have C');
}else if(result >= 50 && result <= 60){
    document.write('You have B');
}else if(result >= 60 && result <= 70){
    document.write('You have A-');
}else if(result >= 70 && result <= 80){
    document.write('You have A');
}else if(result >= 80 && result<= 100){
    document.write('You have A+');
}else{
    document.write('Faile');
}


document.write('<br>');
document.write('<br>');
document.write('<br>');
document.write('<br>');

//*********** ATM Cash writhdraw*********** */
var a = 'RightPin';
var b = 'CashWithdraw';
var c = 'BalanceInquary';
var d = 'LogOut';
var e = 'PutYourAmount';
var f = 500;

if(a == 'RightPin'){
    // document.write('Okay thats a right pin code');
    if(b== 'CashWithdraw'){
        // document.write('Are you ready for check out');
        if(c== 'BalanceInquary'){
            // document.write('Check your balanc');
            if(d== 'LogOut'){
                // document.write('Logout successful');
                if(e== 'PutYourAmount'){
                    // document.write('Put your amount');
                    if(f== 500 ||5000 || 8000 || 10000){
                        document.write('Total amount 5000 tk.')
                    }
                    else{
                        document.write('Wrong input');
                    }
                }
                else{
                    document.write('Wrong input');
                }
            }
            else{
                document.write('Sorry try again');
            }
        }
        else{
            document.write('Sorry try again');
        }
    }
    else{
        document.write('Sorry wrong input');
    }
}

else{
    document.write('Wrong pin')
}