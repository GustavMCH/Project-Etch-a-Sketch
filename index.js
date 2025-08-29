//create the grid with 16x16 for starters
function createGrid(n = 16) {
    const grid = n * n;
    const divSquare = document.querySelector("#gridContainer");
    divSquare.innerHTML = "";

    // Calculate square size based on container size
    const squareSize = divSquare.clientWidth/ n;

    for (let i = 0; i < grid; i++) {
        let smallSquare = document.createElement("div");
        smallSquare.classList.add("square");
        smallSquare.style.width = `${squareSize}px`;
        smallSquare.style.height = `${squareSize}px`;

        // attach listener right when square is created
        smallSquare.addEventListener("mouseenter", event => {
            event.currentTarget.style.backgroundColor = `
            rgb(${Math.floor(Math.random() * 256)}, 
            ${Math.floor(Math.random() * 256)}, 
            ${Math.floor(Math.random() * 256)})`;
        });

        divSquare.appendChild(smallSquare);
    }
}

//Reset button
const btn = document.querySelector(".reset")
btn.addEventListener("click", () => {
    const mouseMovement = document.querySelectorAll(".square");
    mouseMovement.forEach(oneSquare => {
        oneSquare.style.backgroundColor = "";
    });
});

//create a button that asks how many nxn max of 100.
const numGrid = document.querySelector(".number");
numGrid.addEventListener("click", () =>{
    let num;
    do {
        num = prompt("Enter number of squares bellow 100")
        num = Number(num);
    } while (isNaN(num) || num < 1 || num > 100)

    createGrid(num);
})

createGrid();

console.log("you need to remember, focus and curiosity.")