const display = document.getElementById("input")
const buttons = document.querySelectorAll(".buttons button")
const buttonEq = document.getElementById("equal")
console.log(buttonEq)


buttons.forEach(button =>{
    button.addEventListener("click", ()=>{
        
        const btnText = button.innerText
        if(btnText === "C"){
            clear()
        } else if(btnText !== "="){
            display.value += btnText
        }
    })  
})

function clear(){
    display.value = ""
}

buttonEq.addEventListener("click", ()=>{
    const value = display.value
    display.value = eval(value)
})

console.log(buttonEq)

