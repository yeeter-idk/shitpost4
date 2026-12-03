let partitionManager = {
  CELL_SIZE: 27,
  width: -1,
  height: -1,
  grid: null,
  setup: function(sceneWidth, sceneHeight) {
    this.width = Math.ceil(sceneWidth / this.CELL_SIZE);
    this.height = Math.ceil(sceneHeight / this.CELL_SIZE);
    
    this.grid = Array.from({ length: this.width }, () => Array.from({ length: this.height }, () => []));
  },
  getElemCell: function(elem) {
    return [
      Math.floor((elem.x + elem.width / 2) / this.CELL_SIZE),
      Math.floor((elem.y + elem.height / 2) / this.CELL_SIZE)
    ];
  },
  update: function() {
    for(let x = 0; x < this.width; x++)
      for(let y = 0; y < this.height; y++)
        this.grid[x][y] = [];
    
    for(let i = 0; i < elements.length; i++){
      let elem = elements[i];
      
      let [cellX, cellY] = this.getElemCell(elem);
      
      this.grid[cellX][cellY].push(i);
    }
  },
  getNearCells: function(thisElem) {
    let output = [];
    
    let [cellX, cellY] = this.getElemCell(thisElem);
    
    for(let dx = -1; dx <= 1; dx++){
      for(let dy = -1; dy <= 1; dy++){
        let x = cellX + dx;
        let y = cellY + dy;
        
        if(x < 0 || x >= this.width) break;
        if(y < 0 || y >= this.height) break;

        output.push(...this.grid[x][y]);
      }
    }
    
    return output;
  },
  debugDraw: function() {
    ctx.lineWidth = 2;
    for(let x = 0; x < this.width; x++){
      for(let y = 0; y < this.height; y++){
        let cell = this.grid[x][y];
        if(cell.length > 0){
          ctx.globalAlpha = 1;
        }else{
          ctx.globalAlpha = 0.05;
        }
        ctx.strokeRect(x * this.CELL_SIZE, y * this.CELL_SIZE, this.CELL_SIZE, this.CELL_SIZE);
      }
    }
    ctx.globalAlpha = 1;
  }
};