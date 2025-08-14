// container for etch a sketch
const body = document.body
body.style.display = "flex";
body.style.justifyContent = "center";
body.style.alignItems = "center";
body.style.flexDirection = "column";
body.style.gap = "10px";
const container = document.querySelector(".grid");
container.style.display = "flex";
container.style.width = "768px";
container.style.height = "768px";
container.style.flexWrap = "wrap";

// define values for grid
let gridSize = 16;
let boxSize = 768 / gridSize;
let counter = gridSize * gridSize;
let holdClick = false;
let setMaxOpacity = false;

createGrid();

const newGrid = document.querySelector(".new");
newGrid.addEventListener("click", ()=>{
    // remove past gridElement from container
    while(container.firstChild){
        container.removeChild(container.firstChild);
    }
    let input = 200;
    while(input > 100){
        input = prompt("Enter the amount of boxes you want per size (1-100):");
        if(input > 100 || input < 1){
            alert("Please enter a number within 1 to 100.");
        }
        else{
            gridSize = input;
            boxSize = 768 / gridSize;
            counter = gridSize * gridSize;
            createGrid();
        }
    }
})

// toggle opacity
const maxOpacity = document.querySelector(".max");
// set not to toggle yes or no
maxOpacity.addEventListener("click",()=> setMaxOpacity = !setMaxOpacity);

// generate etch a sketch grid
function createGrid(){
    for(let i = 1; i <= counter; i++){
        const gridElement = document.createElement("div");
        gridElement.style.borderStyle = "solid";
        gridElement.style.boxSizing = "border-box";
        gridElement.style.borderWidth = "thin";
        gridElement.style.width = `${boxSize}px`;
        gridElement.style.height = `${boxSize}px`;
        gridElement.opacity = 0;
        container.appendChild(gridElement);
        console.log(counter);

        // click and drag functionality
        gridElement.addEventListener("mousedown", (event)=>{
            holdClick = true;
            event.preventDefault();
        })
        document.addEventListener("mouseup", ()=>{
            holdClick = false;
        })

        gridElement.addEventListener("click", ()=>{
            // toggle opacity
            if(setMaxOpacity === true){
                gridElement.opacity = 1;
            }else{
                gridElement.opacity = Math.min(gridElement.opacity += 0.1, 1);
            }
            // randomise color
            gridElement.style.backgroundColor = `rgb(${randomInteger()},${randomInteger()},${randomInteger()}, ${gridElement.opacity})`;
        })
        gridElement.addEventListener("mouseover", ()=>{
            if(holdClick === true){
                if(setMaxOpacity === true){
                    gridElement.opacity = 1;
                }else{
                    gridElement.opacity = Math.min(gridElement.opacity += 0.1, 1);
                }
                gridElement.style.backgroundColor = `rgba(${randomInteger()},${randomInteger()},${randomInteger()}, ${gridElement.opacity})`;
            }
        })   
    }
}

// set random rgb value
function randomInteger(){
    return Math.round(Math.random() * (255 - 0));
}


