let rasterDivs = document.querySelectorAll("#raster .row div");
let buttons = document.querySelectorAll(".tab button")
console.log(buttons);
buttons.forEach(button => {
    button.addEventListener("click", () => {
        if (button.id == "singleView") {
            rasterDivs.forEach(div => {
                div.className = ""
                div.classList.add("col", "small-12", "medium-7");

            })
        }

            if (button.id == "defaultOpen") {
                rasterDivs.forEach(div => {
                    div.className = ""
                    div.classList.add("col", "small-4", "medium-3");
                })
            }
        })


})

/*
function setBackground(element, color) {
    element.style.backgroundColor = color;
}*/