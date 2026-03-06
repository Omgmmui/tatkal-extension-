chrome.storage.local.get(null,function(data){

setTimeout(()=>{

// Auto select Tatkal quota
let quota = document.querySelector("select[formcontrolname='quota']")
if(quota){
    quota.value = "TQ"
    quota.dispatchEvent(new Event('change'))
}

// Auto select Sleeper class
let classes = document.querySelectorAll("button")
classes.forEach(btn=>{
    if(btn.innerText.includes("SL")){
        btn.click()
    }
})

// Auto fill passengers
let names = document.querySelectorAll("input[formcontrolname='passengerName']")
let ages = document.querySelectorAll("input[formcontrolname='passengerAge']")
let genders = document.querySelectorAll("select[formcontrolname='passengerGender']")

if(names[0]) names[0].value = data.name1
if(ages[0]) ages[0].value = data.age1
if(genders[0]) genders[0].value = data.gender1

if(names[1]) names[1].value = data.name2
if(ages[1]) ages[1].value = data.age2
if(genders[1]) genders[1].value = data.gender2

// Disable travel insurance
let insurance = document.querySelector("input[type='checkbox']")
if(insurance){
    insurance.checked = false
}

},1500)

})