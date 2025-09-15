class Block {
  constructor(index, timestamp, data, previousHash = '') {
    this.index = index;
    this.timestamp = timestamp;
    this.data = data;
    this.previousHash = previousHash;
    this.hash = this.calculateHash();
  }

  calculateHash() {
    return (
      this.index +
      this.timestamp +
      JSON.stringify(this.data) +
      this.previousHash
    ).toString().hashCode();
  }
}

class Blockchain {
  constructor() {
    this.chain = [this.createGenesisBlock()];
  }

  createGenesisBlock() {
    return new Block(0, new Date().toISOString(), "Genesis Block", "0");
  }

  getLatestBlock() {
    return this.chain[this.chain.length - 1];
  }

  addBlock(newBlock) {
    newBlock.previousHash = this.getLatestBlock().hash;
    newBlock.hash = newBlock.calculateHash();
    this.chain.push(newBlock);
  }
}

// Simple hash function (NOT secure!)
String.prototype.hashCode = function() {
  let hash = 0;
  for (let i = 0; i < this.length; i++) {
    hash = (hash << 5) - hash + this.charCodeAt(i);
    hash |= 0; // Convert to 32bit integer
  }
  return hash;
};

const myBlockchain = new Blockchain();

function addBlock() {
  const data = document.getElementById('dataInput').value;
  if (!data.trim()) {
    alert("Please enter some data.");
    return;
  }

  const newBlock = new Block(
    myBlockchain.chain.length,
    new Date().toISOString(),
    data
  );

  myBlockchain.addBlock(newBlock);
  document.getElementById('dataInput').value = '';
  displayBlockchain();
}

function displayBlockchain() {
  const container = document.getElementById('blockchainDisplay');
  container.innerHTML = '';

  myBlockchain.chain.forEach(block => {
    const div = document.createElement('div');
    div.className = 'block';
    div.innerHTML = `
      <strong>Index:</strong> ${block.index}<br>
      <strong>Timestamp:</strong> ${block.timestamp}<br>
      <strong>Data:</strong> ${block.data}<br>
      <strong>Hash:</strong> ${block.hash}<br>
      <strong>Prev Hash:</strong> ${block.previousHash}
    `;
    container.appendChild(div);
  });
}

// Initial render
displayBlockchain();
