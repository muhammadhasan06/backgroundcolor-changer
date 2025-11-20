console.log("hey")

let colors = ["#D9CFC7","#d1ae91ff", "#53629E", "#8FABD4","#BBC863","#658C58","#FF8F8F","#d33a63ff"]
let currentIndex = 0
let div = document.querySelector("div")
let para = document.querySelector("p")
let btn = document.querySelector("button")

div.appendChild(btn)
div.appendChild(para)

document.body.style.display = "flex"
document.body.style.justifyContent = "center"   // horizontal
document.body.style.alignItems = "center"       // vertical
document.body.style.height = "100vh"            // full screen height
div.style.textAlign = "center"
para.style.fontFamily= "Impact";
para.style.textDecoration = "underline"
para.innerText = ""
para.style.lineHeight = "7"
para.style.letterSpacing = "5px"
btn.style.padding = "10px"
btn.style.borderRadius = "10px"
btn.style.fontSize = "35px"
btn.style.fontWeight = "bold"
btn.style.border = "2px solid black"
btn.style.backgroundColor = "transparent"
function clickBtn() {
    let element = colors[currentIndex];
    document.body.style.backgroundColor = element
    para.innerHTML = `➤${element}`
    currentIndex++
    if (currentIndex >= colors.length) {
        currentIndex = 0
        para.innerText = ""
    }
} 