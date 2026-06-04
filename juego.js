const solucionBase = [
    [5,3,4,6,7,8,9,1,2],
    [6,7,2,1,9,5,3,4,8],
    [1,9,8,3,4,2,5,6,7],

    [8,5,9,7,6,1,4,2,3],
    [4,2,6,8,5,3,7,9,1],
    [7,1,3,9,2,4,8,5,6],

    [9,6,1,5,3,7,2,8,4],
    [2,8,7,4,1,9,6,3,5],
    [3,4,5,2,8,6,1,7,9]
];

let puzzle = [];
let solucion = [];

const board = document.getElementById("board");

function copiarTablero(tablero){
    return tablero.map(fila => [...fila]);
}

function mezclarNumeros(tablero){

    let numeros = [1,2,3,4,5,6,7,8,9];

    // Mezclar números
    numeros.sort(() => Math.random() - 0.5);

    let nuevo = tablero.map(fila =>
        fila.map(num => numeros[num - 1])
    );

    return nuevo;
}

function crearPuzzle(tablero){

    let nuevo = copiarTablero(tablero);

    // Cantidad de espacios vacíos
    let espacios = 45;

    while(espacios > 0){

        let fila = Math.floor(Math.random() * 9);
        let col = Math.floor(Math.random() * 9);

        if(nuevo[fila][col] !== 0){

            nuevo[fila][col] = 0;
            espacios--;
        }
    }

    return nuevo;
}

function nuevoJuego(){

    solucion = mezclarNumeros(solucionBase);

    puzzle = crearPuzzle(solucion);

    crearTablero();
}

function crearTablero(){

    board.innerHTML = "";

    for(let fila = 0; fila < 9; fila++){

        for(let col = 0; col < 9; col++){

            const input = document.createElement("input");

            input.type = "text";
            input.maxLength = 1;

            input.classList.add("cell");

            input.dataset.fila = fila;
            input.dataset.col = col;

            if(puzzle[fila][col] !== 0){

                input.value = puzzle[fila][col];
                input.disabled = true;
                input.classList.add("fixed");
            }

            input.addEventListener("input", () => {

                const valor = input.value;

                if(valor < 1 || valor > 9){
                    input.value = "";
                }

                input.classList.remove("correct");
                input.classList.remove("wrong");
            });

            board.appendChild(input);
        }
    }
}

function verificar(){

    const inputs = document.querySelectorAll(".cell");

    let errores = 0;
    let completo = true;

    inputs.forEach(input => {

        if(input.disabled) return;

        const fila = input.dataset.fila;
        const col = input.dataset.col;

        const valorUsuario = parseInt(input.value);

        if(!valorUsuario){
            completo = false;
            return;
        }

        if(valorUsuario === solucion[fila][col]){

            input.classList.remove("wrong");
            input.classList.add("correct");

        } else {

            input.classList.remove("correct");
            input.classList.add("wrong");

            errores++;
            completo = false;
        }
    });

    if(completo && errores === 0){

        setTimeout(() => {
            alert("🎉 ¡Ganaste!");
        }, 100);

    } else if(errores > 0){

        alert("❌ Tienes " + errores + " errores.");

    } else {

        alert("🧩 El Sudoku no está completo.");
    }
}

function reiniciar(){
    nuevoJuego();
}

nuevoJuego();