document.getElementById("save").onclick = function(){

let data = {
name1: document.getElementById("name1").value,
age1: document.getElementById("age1").value,
gender1: document.getElementById("gender1").value,

name2: document.getElementById("name2").value,
age2: document.getElementById("age2").value,
gender2: document.getElementById("gender2").value
}

chrome.storage.local.set(data)

alert("Passenger data saved")
}