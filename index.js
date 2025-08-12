// container for etch a sketch
const body = document.body
body.style.display = "flex";
body.style.justifyContent = "center";
body.style.alignItems = "center";
const container = document.querySelector("div");
container.style.display = "flex";
container.style.width = "738px";
container.style.height = "768px";
container.style.flexWrap = "wrap";

let counter = 256;
let holdClick = false;
// generate etch a sketch grid
for(let i = 1; i <= counter; i++){
    const gridElement = document.createElement("div");
    gridElement.style.borderStyle = "solid";
    gridElement.style.boxSizing = "border-box";
    gridElement.style.padding = "20px";
    container.appendChild(gridElement);

    // click and drag functionality
    gridElement.addEventListener("mousedown", (event)=>{
        holdClick = true;
        event.preventDefault();
    })
    gridElement.addEventListener("mouseup", ()=>{
        holdClick = false;
    })
    gridElement.addEventListener("click", ()=>{
        gridElement.style.backgroundColor = "red";
    })
    gridElement.addEventListener("mouseover", ()=>{
        if(holdClick === true){
            gridElement.style.backgroundColor = "red";
        }

    })
}
