let Box = document.getElementById("box");
        let Btn = document.getElementById("btn");
        let colorChanger = () =>{
            Box.style.backgroundColor = "yellow";
        }
        Btn.addEventListener("click",colorChanger)