const menu = document.querySelector(".menu")

const select1 = document.querySelector(".select1")
const select2 = document.querySelector(".select2")

const img1 = document.querySelector(".img1")
const img2 = document.querySelector(".img2")

const btn = document.querySelector(".btn")
const input = document.querySelector(".input")

const result = document.querySelector(".result")

let country_code1 = "usd"
let country_code2 = "inr"

let currencyValue 


window.addEventListener("click",(e) => {
    if (e.target.closest(".toggle")) {
        menu.style.display = "flex"
    }else {
        menu.style.display = "none"
    }
})

async function apiCall() {
    const base_url = `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${country_code1}.json`

    let response = await fetch(base_url)

    let data = await response.json()
    currencyValue = data[country_code1][country_code2]

}


select1.addEventListener("change",function (){
    let CN = this.options[this.selectedIndex].dataset.country
    country_code1 = this.options[this.selectedIndex].value
    let imgUrl1 = `https://flagcdn.com/w40/${CN}.png`
    img1.src = imgUrl1

})

select2.addEventListener("change",function (){
    let CN = this.options[this.selectedIndex].dataset.country
    country_code2 = this.options[this.selectedIndex].value
    let imgUrl2 = `https://flagcdn.com/w40/${CN}.png`
    img2.src = imgUrl2
})

btn.addEventListener("click",convertor)
input.addEventListener("keydown", function(e){
    if (e.key === "Enter"){
        convertor()
    }
})

async function convertor (){
    await apiCall()
    let amount = Number(input.value)
    if (isNaN(amount) || input.value === "") {
        alert("Please enter a valid number")
        input.value = ""
        result.innerText = "0"
        return
    } else {
        let finalValue = Number((currencyValue * amount).toFixed(2))
        
        result.innerText = finalValue
    }

}