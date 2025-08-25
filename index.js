const NumOfGrid = prompt("Enter length of grid you world like: ", 1)

const divContainer = document.querySelector(".container")

for (let i = 1; i <= 16; i++) {
    for (let j = 1; j <= 16; j++) {
    const boxDiv = document.createElement("div")
    boxDiv.classList.add("boxDiv")

    boxDiv.textContent = `${i}`
    
    divContainer.appendChild(boxDiv)  
    
    function colorChanger() {
        const random = () => Math.floor(Math.random() * 256) + 1;

        boxDiv.style.backgroundColor = `rgb(${random()},${random()},${random()})`
    }
    
    boxDiv.addEventListener('mouseenter', colorChanger)
    }
}

