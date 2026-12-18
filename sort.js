import Color from "https://colorjs.io/dist/color.js";

async function logLatestCommit() {
  const username = 'Miles-Kurth';
  const repo = 'sorting';
  const host = ['api', 'github', 'com'].join('.');
  const url = `https://${host}/repos/${username}/${repo}/commits?per_page=1`;

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`GitHub API error: ${response.status}`);
    }
    const data = await response.json();
    const latestMessage = data[0].commit.message;
    console.log('Latest commit:', latestMessage);
  } catch (error) {
    console.error('Failed to fetch commit:', error);
  }
}
logLatestCommit();



const width = 512;
const height = 512;


const sortButton = document.createElement('button');
sortButton.textContent = 'SORT'; sortButton.type = 'button';
sortButton.addEventListener('click', () => { sort(); });
document.body.insertBefore(sortButton, document.body.childNodes[0]);

const shuffleButton = document.createElement('button');
shuffleButton.textContent = 'SHUFFLE'; shuffleButton.type = 'button';
shuffleButton.addEventListener('click', () => { shuffle(); });
document.body.insertBefore(shuffleButton, document.body.childNodes[0]);


var scene = {
    canvas : document.createElement("canvas"),
    start : function() {
        this.canvas.id = 'myCanvas';
        this.canvas.width = width;
        this.canvas.height = height;
        this.context = this.canvas.getContext("2d");
        document.body.insertBefore(this.canvas, document.body.childNodes[0]);
        // this.interval = setInterval(updateScene, 20);
    },
    clear : function() {
        this.context.clearRect(0, 0, this.canvas.width, this.canvas.height);
    }
}

scene.start()

const canvas = scene.canvas;
const ctx = scene.context;
const imageData = ctx.createImageData(canvas.width, canvas.height);
const data = imageData.data;





function shuffle() {
    for (let i = 0; i < data.length; i += 4) {
        const L = Math.random() * 1;    // Lightness: 0 to 1
        const C = Math.random() * 0;    // Chroma: 0 to ~0.32 (keeps most colors near sRGB gamut; overwritten to grayscale)
        const H = Math.random() * 360;  // Hue: 0 to 360 degrees

        const [r, g, b] = oklchToSrgb8(L, C, H);

        data[i] = r;
        data[i + 1] = g;
        data[i + 2] = b;
        data[i + 3] = 255;
    }
    ctx.putImageData(imageData, 0, 0);
}

function sort() {
    console.log('TO-DO: sort');
}


function oklchToSrgb8(L, C, H) {
  // 1. OKLCH to OKLab
  const hRad = H * (Math.PI / 180);
  const a = C * Math.cos(hRad);
  const b = C * Math.sin(hRad);

  // 2. OKLab to nonlinear LMS
  const l_ = L + 0.3963377774 * a + 0.2158037573 * b;
  const m_ = L - 0.1055613458 * a - 0.0638541728 * b;
  const s_ = L - 0.0894841775 * a - 1.2914855480 * b;

  // 3. Cube to get linear LMS
  const l = l_ * l_ * l_;
  const m = m_ * m_ * m_;
  const s = s_ * s_ * s_;

  // 4. Linear LMS to linear sRGB
  const rLin = +4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s;
  const gLin = -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s;
  const bLin = -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s;

  // 5. Gamma encode and clamp to [0, 255]
  const to8Bit = (c) => {
    const clamped = Math.min(1, Math.max(0, c));
    const srgb = clamped <= 0.0031308
      ? 12.92 * clamped
      : 1.055 * Math.pow(clamped, 1 / 2.4) - 0.055;
    return Math.round(srgb * 255);
  };

  return [to8Bit(rLin), to8Bit(gLin), to8Bit(bLin)];
}


document.addEventListener('keydown', (event) => {
    if (event.repeat) return;

    if (event.key === 'KeyO') {
        console.log('O key was pressed!');
        shuffle();
    }
});
document.addEventListener('keydown', (event) => {
    if (event.repeat) return;

    if (event.key === 'KeyP') {
        console.log('P key was pressed!');
    }
});

shuffle();





// function updateScene() {
//     gameArea.clear();
//     for (let r = 0; r < cardArray.length; r++){
//         for (let c = 0; c < cardArray[r].length; c++){
//             cardArray[r][c].update();
//         }
//     }
//     updateGlobalHue();    
// }

// function start() {
//     scene.start();
//     shuffle();
// }

// start();
