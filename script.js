function table(){
    let value1 = document.getElementById("value1").value;
    let value2 = document.getElementById("value2").value;
    
    document.getElementById("result").innerHTML = "";

    for(let value3=1; value3 <= value2; value3++){
        document.getElementById("result").innerHTML += `${value1} x ${value3} = ${(value1*value3)}<br>`;
    }
}