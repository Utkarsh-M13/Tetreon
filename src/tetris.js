// These are the matrices to define the tetriminos
const tetriminos = {
  i : [
    [
    [0,0,0,0],
    [1,1,1,1],
    [0,0,0,0],
    [0,0,0,0],
  ],
  [
    [0,1,0,0],
    [0,1,0,0],
    [0,1,0,0],
    [0,1,0,0],
  ],
  ],
  j : [
        [
          [0,1,0],
          [0,1,0],
          [1,1,0],
      ],
      [
          [1,0,0],
          [1,1,1],
          [0,0,0],
      ],
      [
          [0,1,1],
          [0,1,0],
          [0,1,0],
      ],
      [
          [0,0,0],
          [1,1,1],
          [0,0,1],
      ],
  ],
  l : [
        [
          [0,1,0],
          [0,1,0],
          [0,1,1],
      ],
      [
          [0,0,0],
          [1,1,1],
          [1,0,0],
      ],
      [
          [1,1,0],
          [0,1,0],
          [0,1,0],
      ],
      [
          [0,0,1],
          [1,1,1],
          [0,0,0],
      ],
  ],
  t : [
        [
          [0,0,0],
          [0,1,0],
          [1,1,1],
      ],
      [
          [1,0,0],
          [1,1,0],
          [1,0,0],
      ],
      [
          [1,1,1],
          [0,1,0],
          [0,0,0],
      ],
      [
          [0,0,1],
          [0,1,1],
          [0,0,1],
      ],
  ],
  z : [
        [
          [1,1,0],
          [0,1,1],
          [0,0,0],
      ],
      [
          [0,0,1],
          [0,1,1],
          [0,1,0],
      ],
      [
          [0,0,0],
          [1,1,0],
          [0,1,1],
      ],
      [
          [0,1,0],
          [1,1,0],
          [1,0,0],
      ],
  ],
  s : [
        [
          [0,1,1],
          [1,1,0],
          [0,0,0],
      ],
      [
          [0,1,0],
          [0,1,1],
          [0,0,1],
      ],
      [
          [0,0,0],
          [0,1,1],
          [1,1,0],
      ],
      [
          [1,0,0],
          [1,1,0],
          [0,1,0],
      ],
  ],
  o : [
      [
      [1,1],
      [1,1],
    ],[
      [1,1],
      [1,1],
    ]
  ]

}
const rotationStates = {
  l: {
    0:[-1,0],
    1:[1,0],
    2:[0,0],
    3:[0,0],
  },
  j: {
    0:[1,0],
    1:[-1,0],
    2:[0,0],
    3:[0,0],
  },
  t: {
    0:[0,0],
    1:[0,0],
    2:[0,0],
    3:[0,0],
  },
  s: {
    0:[0,0],
    1:[0,0],
    2:[0,0],
    3:[0,0],
  },
  z: {
    0:[0,0],
    1:[0,0],
    2:[0,0],
    3:[0,0],
  },
  i: {
    0:[0,0],
    1:[0,0],
  },
  o: {
    0:[0,0],
  },
};
let lines = 0;
let score = 0;
let level = 1;
let gameOver = false;

document.getElementById("startGame").addEventListener("click",function(){
  window.game.scene.keys["TetrisScene"].resetGame();
  chrome.runtime.sendMessage({ action: "getHighestScore" }, (response) => {
    document.getElementById("hScoreDisplay").innerText = `Highest Score: ${response.highestScore}`
}) });
let nextTetriminoImage = document.getElementById("nextTetriminoImage");
let scoreNumber = document.getElementById("scoreNumber");
// This is the scene used by phaser that contains most of the game logic
class TetrisScene extends Phaser.Scene {

  // This just phaser boiler plate
  // The gameboard keeps a track of the current state of the game
  // The current tetrimino is used to keep a track of what piece is currently being played
  constructor() {
    super({key: "TetrisScene"});
    this.gameboard = [];
    this.currentTetrimino = null;
    this.blockSprites = []
    this.wallKick = 0;
    for (let i  = 0; i < 21; i++) {
      this.blockSprites[i] = new Array(10).fill(null);
    
    }
  }

  // Preload is used by phaser to load assets before the game starts
  // We are using the preload to also calculate how big each tetrimino brick is
  preload() {
    this.load.image("i","../assets/img/tetriminos/i.png");
    this.load.image("o","../assets/img/tetriminos/o.png");
    this.load.image("j","../assets/img/tetriminos/j.png");
    this.load.image("l","../assets/img/tetriminos/l.png");
    this.load.image("z","../assets/img/tetriminos/z.png");
    this.load.image("s","../assets/img/tetriminos/s.png");
    this.load.image("t","../assets/img/tetriminos/t.png");
    this.load.image("t1","../assets/img/tetriminos/t1.png");
    this.load.image("i1","../assets/img/tetriminos/i1.png");
    this.load.image("j1","../assets/img/tetriminos/j1.png");
    this.load.image("l1","../assets/img/tetriminos/l1.png");
    this.load.image("z1","../assets/img/tetriminos/z1.png");
    this.load.image("s1","../assets/img/tetriminos/s1.png");
    this.load.image("t2","../assets/img/tetriminos/t2.png");
    this.load.image("j2","../assets/img/tetriminos/j2.png");
    this.load.image("l2","../assets/img/tetriminos/l2.png");
    this.load.image("s2","../assets/img/tetriminos/s2.png");
    this.load.image("z2","../assets/img/tetriminos/z2.png");
    this.load.image("t3","../assets/img/tetriminos/t3.png");
    this.load.image("j3","../assets/img/tetriminos/j3.png");
    this.load.image("l3","../assets/img/tetriminos/l3.png");
    this.load.image("s3","../assets/img/tetriminos/s3.png");
    this.load.image("z3","../assets/img/tetriminos/z3.png");
    this.load.image("block-o","../assets/img/SingleBlocks/block-o.png");
    this.load.image("block-i","../assets/img/SingleBlocks/block-i.png");
    this.load.image("block-j","../assets/img/SingleBlocks/block-j.png");
    this.load.image("block-l","../assets/img/SingleBlocks/block-l.png");
    this.load.image("block-t","../assets/img/SingleBlocks/block-t.png");
    this.load.image("block-s","../assets/img/SingleBlocks/block-s.png");
    this.load.image("block-z","../assets/img/SingleBlocks/block-z.png");
    this.load.image("board","../assets/img/gridBoard.png");
    this.load.on("complete", () => {
      const oTetrimino = this.textures.get("o").getSourceImage();
      this.blockSize = oTetrimino.width/2;
      console.log(this.blockSize);
    });
  }

  // Create is used by phaser to actually create the game
  
  
  create() {
    // We set the bg as an image
    // TODO: might have to figure an image or replace it with something else
    let bg = this.add.image(0,0, "board");
    bg.setOrigin(0, 0);

    // We set the origin and the width and height of the background
    bg.displayWidth = this.sys.game.config.width;
    bg.displayHeight = this.sys.game.config.height;

    // We initialise the gameboard with 0s
    for (let i  = 0; i < 21; i++) {
      this.gameboard[i] = [];
      for (let j = 0; j < 10; j++) {
        this.gameboard[i][j] = 0;
      }
    }

    // The move interval is how long it takes before the block falls
    // As phaser runs at 60fps it ends up being 1s
    this.moveInterval = 45;
    this.moveCounter = 0;

    // This is a vital function that handles all the tetriminos
    this.spawnTetrimino();

    this.cursors = this.input.keyboard.createCursorKeys();
  }
  spawnTetrimino() {
    // Array for all our tetrimino types
    const tetriminos = ["j", "i", "l", "z", "s","t", "o"];
    // const tetriminos = ["t"];
    
    // Initializes a tetrimino at the start of the game
    if (!this.nextTetriminoType) {
      const randomIndex = Math.floor(Math.random()* tetriminos.length);
      this.nextTetriminoType = tetriminos[randomIndex];
    }

    // Makes the next tetrimino the current tetrimino
    this.currentTetriminoType = this.nextTetriminoType;
    
    // Randomizer logic
    const randomIndex = Math.floor(Math.random() * tetriminos.length);
    this.nextTetriminoType = tetriminos[randomIndex];

    // Picks tetriminos
    nextTetriminoImage.src = "../assets/img/Tetriminos/"+this.nextTetriminoType+".png";
    this.currentTetrimino = this.physics.add.image(0, this.blockSize, this.currentTetriminoType)
    const tetriminoWidth = 0.5*this.currentTetrimino.displayWidth/this.blockSize;
    const xOffset = tetriminoWidth%2 === 0 ? (this.blockSize*(10-tetriminoWidth))/2 : 3*this.blockSize;
    this.currentTetrimino.x = xOffset;
    this.currentTetrimino.y = 0;
    this.currentTetrimino.rotationState = 0;
    this.currentTetrimino.setOrigin(0,0);
    this.currentTetrimino.setScale(1);
    this.physics.world.enable(this.currentTetrimino);
    this.currentTetrimino.collideWorldBounds = false;

    // Vital function to handling the game state
    this.currentTetrimino.blocks = this.calculateBlockPositions(this.currentTetriminoType, 0);
    gameOver = this.isGameOver();
    if (gameOver) {
      this.displayEndGameMessage();
      chrome.runtime.sendMessage({ action: "getHighestScore" }, (response) => {
    document.getElementById("hScoreDisplay").innerText = `Highest Score: ${response.highestScore}`;
})
    }
  }

  spawnTetriminoAt(type , x, y, rotationState) {
    this.currentTetrimino = this.physics.add.image(0,this.blockSize,type);
    this.currentTetrimino.setOrigin(0,0);
    this.currentTetrimino.setScale(1);
    this.physics.world.enable(this.currentTetrimino);
    this.currentTetrimino.body.collideWorldBounds =false;
    this.currentTetrimino.x = x+(this.wallKick+rotationStates[this.currentTetriminoType][rotationState][0])*this.blockSize;
    console.log(this.wallKick);
    this.currentTetrimino.y = y+rotationStates[this.currentTetriminoType][rotationState][1]*this.blockSize;
    this.currentTetrimino.rotationState = rotationState;
    this.currentTetrimino.blocks = this.calculateBlockPositions(this.currentTetriminoType, rotationState);
  }
  isGameOver() {
    let spawnLocations = {
      i: [0,3],
      o: [0,4],
      default: [0,3]
    };
    let spawnLocation = spawnLocations[this.currentTetriminoType] || spawnLocations["default"];
    let blockPositions = this.calculateBlockPositions(this.currentTetriminoType,this.currentTetrimino.rotationState);
    for(let block of blockPositions) {
      let x = spawnLocation[1]+block.x;
      let y = spawnLocation[0]+block.y;
      if(this.gameboard[y] && this.gameboard[y][x] === 1) {
        return true;
      }
    }
     return false;
   }

   displayEndGameMessage() {
    this.resetGame();
   }

   resetGame() {
    gameOver = false;
    score=0;
    lines=0;
    level=1;
    scoreNumber.innerText =0;
    this.create();
   }
  calculateBlockPositions(type, rotationState) {
    const positions = [];
    const matrix = tetriminos[type][rotationState];
    for (let a = 0; a < matrix.length; a++) {
      for (let b = 0; b < matrix.length; b++) {
        if (matrix[a][b] === 1) {
          positions.push({x:b, y:a});
        }
      }
    }
    return positions;
  }

  rotate() {
    const numberOfstates = {
        i:2,
        j:4,
        l:4,
        t:4,
        s:4,
        z:4,
        o:1
    }
    let rotationState = (this.currentTetrimino.rotationState+1)%numberOfstates[this.currentTetriminoType];
    let allowRotation = this.isRotationValid(this.currentTetriminoType,rotationState);
    while(!allowRotation && rotationState != this.currentTetrimino.rotationState) {
      rotationState = (rotationState+1)%numberOfstates[this.currentTetriminoType];
      allowRotation = this.isRotationValid(this.currentTetriminoType,rotationState);
      if (rotationState === this.currentTetrimino.rotationState) {
      return;
    }
  }
    
    const x = this.currentTetrimino.x;
    const y = this.currentTetrimino.y;
    this.currentTetrimino.rotationState = rotationState;
    let rotatedType = rotationState == 0 ? this.currentTetriminoType: this.currentTetriminoType+rotationState;
    this.currentTetrimino.destroy();
    this.spawnTetriminoAt(rotatedType,x,y,rotationState);
    this.wallKick = 0;
    this.checkAndHandleLandedTetrimino();
  }

  isRotationValid(type,rotationState) {
    let rotationValid = true;
    const positions = [];
    const matrix = tetriminos[type][rotationState];
    for(let i=0;i<matrix.length;i++) {
      for(let j=0;j<matrix.length;j++) {
        if(matrix[i][j]===1) {
          positions.push({x:j,y:i});
        }
      }
    }
    positions.forEach((block)=>{
      let currentTetriminox = this.currentTetrimino.x+(rotationStates[this.currentTetriminoType][rotationState][0]*this.blockSize);
      let currentTetriminoy = this.currentTetrimino.y+(rotationStates[this.currentTetriminoType][rotationState][1]*this.blockSize);
      const x = Math.floor((currentTetriminox+block.x*this.blockSize)/this.blockSize);
      const y = Math.floor((currentTetriminoy+block.y*this.blockSize)/this.blockSize);
      if(x>9 || x<0 || y<0 || y>20) {
        if (x < -2) {
          this.wallKick < 3 ? this.wallKick = 3 : this.wallKick = this.wallKick;
        } else if (x < -1) {
          this.wallKick < 2 ? this.wallKick = 2 : this.wallKick = this.wallKick;
        } else if (x < 0) {
          this.wallKick < 1 ? this.wallKick = 1 : this.wallKick = this.wallKick;
        } else if (x > 11) {
          this.wallKick > -3 ? this.wallKick = -3 : this.wallKick = this.wallKick;
        } else if (x > 10) {
          this.wallKick > -2 ? this.wallKick = -2 : this.wallKick = this.wallKick;
        } else if (x > 9) {
          this.wallKick > -1 ? this.wallKick = -1 : this.wallKick = this.wallKick;
        } else {
            rotationValid = false;
        }
      } else if (this.gameboard[y][x] == 1) {
        rotationValid = false;
    }});

    return rotationValid;
  }

  update() {
      chrome.runtime.sendMessage({ action: "getHighestScore" }, (response) => {
      document.getElementById("hScoreDisplay").innerText = `Highest Score: ${response.highestScore}`
    })
    this.moveCounter++;
    if (this.currentTetrimino && this.moveCounter >= this.moveInterval) {
      this.setTetriminoOnBoard(0);
      this.currentTetrimino.y += this.blockSize;
      this.moveCounter = 0;
      this.setTetriminoOnBoard(2);
      this.time.delayedCall(500, () => {
        this.checkAndHandleLandedTetrimino();
      })
    }
    if (!this.currentTetrimino) return;
    if (this.cursors.left.isDown && this.moveCounter % 3 == 0) {
      if (!this.isMoveValid(-1)) return;
      this.setTetriminoOnBoard(0);
      this.currentTetrimino.x -= this.blockSize;
      this.setTetriminoOnBoard(2);
      this.checkAndHandleLandedTetrimino();
    }
    if (this.cursors.right.isDown && this.moveCounter % 3 == 0) {
      if (!this.isMoveValid(1)) return;
      this.setTetriminoOnBoard(0);
      this.currentTetrimino.x += this.blockSize;
      this.setTetriminoOnBoard(2);
      this.checkAndHandleLandedTetrimino();
    }
    if (this.cursors.down.isDown && this.moveCounter % 3 == 0) {
      if (!this.hasLanded()) {
        this.setTetriminoOnBoard(0);
        this.currentTetrimino.y += this.blockSize
      this.setTetriminoOnBoard(2);
      }
      if (this.hasLanded()) {
        this.landTetrimino();
      }
    }
    if (Phaser.Input.Keyboard.JustDown(this.cursors.up) && !this.hasLanded()) {
      this.setTetriminoOnBoard(0);
      this.rotate();
      this.setTetriminoOnBoard(2);
    }
    if (Phaser.Input.Keyboard.JustDown(this.cursors.space)) {
      while (!this.hasLanded()) {
        this.currentTetrimino.y += this.blockSize;
      }
      this.landTetrimino()
    }
  }

  checkAndHandleLandedTetrimino() {
    if (this.hasLanded()) {
      this.setTetriminoOnBoard(0);
      this.landTetrimino();
    }
  }
  isMoveValid(direction) {
    let valid  = true;
    this.currentTetrimino.blocks.forEach(block => {
      const x = Math.floor((this.currentTetrimino.x + block.x * this.blockSize)/this.blockSize);
      const y = Math.floor((this.currentTetrimino.y + block.y * this.blockSize)/this.blockSize);

      if (this.gameboard[y][x + direction] === 1 || x+direction < 0 || x+direction > 9) {
      valid = false;
    }
    });
    return valid;
  }

  setTetriminoOnBoard(value) {
    this.currentTetrimino.blocks.forEach((block) => {
      const x = Math.floor((this.currentTetrimino.x + block.x * this.blockSize)/this.blockSize);
      const y = Math.floor((this.currentTetrimino.y + block.y * this.blockSize)/this.blockSize);
      if (x >= 0 && x < 10 && y>= 0 && y < 21) {
        this.gameboard[y][x] = value;
      }
    })
  }

  hasLanded() {
    for (let block of this.currentTetrimino.blocks) {
      const x = Math.floor((this.currentTetrimino.x + block.x * this.blockSize)/this.blockSize);
      const y = Math.floor((this.currentTetrimino.y + block.y * this.blockSize)/this.blockSize);
      if (y>= 20) {
        return true;
      }
      if (y < 21 && x < 10 && this.gameboard[y + 1][x] === 1) {
        return true;
      }
    }
    return false;
  }

  landTetrimino() {
  this.setTetriminoOnBoard(1);
  this.replaceTetriminoWithBlocks();
  this.checkLines();
  this.spawnTetrimino();
  }

  replaceTetriminoWithBlocks() {
  for(let block of this.currentTetrimino.blocks) {
    let x = this.currentTetrimino.x+block.x*this.blockSize;
    let y = this.currentTetrimino.y+block.y*this.blockSize;
    let blockSprite = this.physics.add.image(x,y,"block-"+this.currentTetriminoType);
    blockSprite.setOrigin(0,0);
    blockSprite.setScale(1.02);
    this.physics.world.enable(blockSprite);
    let i = Math.floor(y/this.blockSize);
    let j = Math.floor(x/this.blockSize);
    this.blockSprites[i][j] = blockSprite;
  }
  this.currentTetrimino.destroy();
  this.currentTetrimino = null
 }
 checkLines() {
   let linesToRemove = [];
   let completedTweenCount = 0;
   for (let i=20;i>=1;i--){
     if(this.gameboard[i].every((cell)=>cell === 1)) {
      for (let j=0;j<10;j++) {
        let blockSprite = this.blockSprites[i][j];
        if(blockSprite!==null) {
          this.tweens.add({
            targets:blockSprite,
            alpha:0,
            ease:"Power1",
            duration:50,
            yoyo:true,
            repeat:3,
            onComplete:() => {
              blockSprite.destroy();
              completedTweenCount++;
              if(completedTweenCount === linesToRemove.length*10) {
                this.updateScoreAndLevel(linesToRemove);
                this.shiftBlocks(linesToRemove);
              }
            },
          });
          this.blockSprites[i][j] = null;
        }
      }
      this.gameboard[i] = new Array(10).fill(0);
      linesToRemove.push(i);
     }
   } 
 }
 shiftBlocks(linesToRemove) {
  for(let line of linesToRemove.reverse()){
    for(let k=line;k>=1;k--) {
      for(let j=0;j<10;j++) {
        this.blockSprites[k][j] = this.blockSprites[k-1][j];
        if(this.blockSprites[k][j]!==null) {
          this.blockSprites[k][j].y+= this.blockSize;
        }
      }
      this.gameboard[k] = [...this.gameboard[k-1]];
    }
    this.gameboard[0] = new Array(10).fill(0);
    this.blockSprites[0] = new Array(10).fill(null);
  }
 }

 updateScoreAndLevel(linesToRemove) {
  let linesCleared = linesToRemove.length;
  if(linesCleared>0) {
    let scores = [0,100,250,600,1200];
    score+=scores[linesCleared]*1;
    scoreNumber.innerText = score;
    this.updateHighScore(score);
  }
 }

 updateHighScore(score) {
  chrome.runtime.sendMessage({ action: "updateScore", score: score });
 }
}

const config = {
  type: Phaser.AUTO,
  height:  525,
  width: 250,
  parent: "boardContainer",
  physics: {
    default: "arcade",
    arcade: {
      gravity: {y: 0},
      debug: false
    }
  },
  scene: [TetrisScene],
};

window.game = new Phaser.Game(config);