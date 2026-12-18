import Color from "https://colorjs.io/dist/color.js";

const width = 256;
const height = 256;


var gameArea = {
    canvas : document.createElement("canvas"),
    start : function() {
        this.canvas.width = width;
        this.canvas.height = height;
        this.context = this.canvas.getContext("2d");
        document.body.insertBefore(this.canvas, document.body.childNodes[0]);
        this.interval = setInterval(updateGameArea, 20);
    },
    clear : function() {
        this.context.clearRect(0, 0, this.canvas.width, this. canvas. height);
    }
}


let image = new ImageData(width, height);



function populate() {
    image.forEach(element => {
        
    });
}

function shuffle() {

}


function getGray() {
    let r = (Math.random() * 256);
    let g = (Math.random() * 256);
    let b = (Math.random() * 256);
}


function start() {
    gameArea.start();
}



start();
