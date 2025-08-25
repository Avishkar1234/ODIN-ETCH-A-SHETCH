function colorChanger() {
    const random = () => Math.floor(Math.random() * 256);
    
    this.style.backgroundColor = `rgb(${random()},${random()},${random()})`
}

function createGrid(size) {
    for (let i = 1; i <= size; i++) {
        for (let j = 1; j <= size; j++) {
            const boxDiv = document.createElement("div")
            boxDiv.classList.add("boxDiv")
            boxDiv.style.width = (800 / size) + "px"
            boxDiv.style.height = (800 / size) + "px"
            
            divContainer.appendChild(boxDiv)  
            
            
            boxDiv.addEventListener('mouseenter', colorChanger)
        }
    }
}

const divContainer = document.querySelector(".container")

const button = document.createElement("button")
button.textContent = "No. of Grids"

const NumOfGrid = () => +prompt("Enter length of grid you world like: ", 1)
button.addEventListener("click",() => {
    let size = NumOfGrid();
    if(!size || size > 100 || size < 0) {
        alert("Please enter a size less than 100")
        return;
    }
    divContainer.innerHTML = "";
    createGrid(size)
})

createGrid(16)

document.body.insertBefore(button, divContainer)

