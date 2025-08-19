export interface CertificateData {
  studentName: string;
  degree: string;
  department: string;
  year: string;
}

export interface PublicationData {
  title: string;
  authors: string;
  department: string;
  year: string;
}

export interface Block {
  index: number;
  timestamp: number;
  type: 'certificate' | 'publication';
  data: CertificateData | PublicationData;
  previousHash: string;
  hash: string;
}

export class AcademicBlockchain {
  private chain: Block[];
  private readonly STORAGE_KEY = 'acadchain-blockchain';

  constructor() {
    this.chain = this.loadChain();
    if (this.chain.length === 0) {
      this.chain = [this.createGenesisBlock()];
      this.saveChain();
    }
  }

  private createGenesisBlock(): Block {
    return {
      index: 0,
      timestamp: Date.now(),
      type: 'certificate',
      data: {
        studentName: 'Genesis Block',
        degree: 'System Initialization',
        department: 'AcadChain',
        year: '2025'
      } as CertificateData,
      previousHash: '0',
      hash: this.calculateHash(0, Date.now(), 'certificate', {
        studentName: 'Genesis Block',
        degree: 'System Initialization',
        department: 'AcadChain',
        year: '2025'
      }, '0')
    };
  }

  private calculateHash(
    index: number,
    timestamp: number,
    type: string,
    data: CertificateData | PublicationData,
    previousHash: string
  ): string {
    const dataString = JSON.stringify(data);
    const hashInput = `${index}${timestamp}${type}${dataString}${previousHash}`;
    return this.simpleHash(hashInput);
  }

  private simpleHash(input: string): string {
    let hash = 0;
    if (input.length === 0) return hash.toString();
    
    for (let i = 0; i < input.length; i++) {
      const char = input.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash; // Convert to 32bit integer
    }
    
    // Convert to positive hex string
    const hexHash = Math.abs(hash).toString(16);
    return `0x${hexHash.padStart(8, '0')}`;
  }

  getLatestBlock(): Block {
    return this.chain[this.chain.length - 1];
  }

  addCertificate(certificateData: CertificateData): Block {
    const newBlock = this.createBlock('certificate', certificateData);
    this.chain.push(newBlock);
    this.saveChain();
    return newBlock;
  }

  addPublication(publicationData: PublicationData): Block {
    const newBlock = this.createBlock('publication', publicationData);
    this.chain.push(newBlock);
    this.saveChain();
    return newBlock;
  }

  private createBlock(type: 'certificate' | 'publication', data: CertificateData | PublicationData): Block {
    const previousBlock = this.getLatestBlock();
    const newIndex = previousBlock.index + 1;
    const timestamp = Date.now();
    const previousHash = previousBlock.hash;

    const hash = this.calculateHash(newIndex, timestamp, type, data, previousHash);

    return {
      index: newIndex,
      timestamp,
      type,
      data,
      previousHash,
      hash
    };
  }

  verifyByHash(hash: string): Block | null {
    return this.chain.find(block => block.hash === hash) || null;
  }

  verifyByData(type: 'certificate' | 'publication', data: CertificateData | PublicationData): Block | null {
    for (const block of this.chain) {
      if (block.type === type) {
        const blockDataString = JSON.stringify(block.data);
        const inputDataString = JSON.stringify(data);
        if (blockDataString === inputDataString) {
          return block;
        }
      }
    }
    return null;
  }

  getChain(): Block[] {
    return [...this.chain];
  }

  isChainValid(): boolean {
    for (let i = 1; i < this.chain.length; i++) {
      const currentBlock = this.chain[i];
      const previousBlock = this.chain[i - 1];

      if (currentBlock.hash !== this.calculateHash(
        currentBlock.index,
        currentBlock.timestamp,
        currentBlock.type,
        currentBlock.data,
        currentBlock.previousHash
      )) {
        return false;
      }

      if (currentBlock.previousHash !== previousBlock.hash) {
        return false;
      }
    }
    return true;
  }

  private saveChain(): void {
    if (typeof window !== 'undefined') {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.chain));
    }
  }

  private loadChain(): Block[] {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(this.STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    }
    return [];
  }

  getStats() {
    const certificates = this.chain.filter(block => block.type === 'certificate').length - 1; // Exclude genesis
    const publications = this.chain.filter(block => block.type === 'publication').length;
    const totalBlocks = this.chain.length;
    
    return {
      certificates,
      publications,
      totalBlocks,
      isValid: this.isChainValid()
    };
  }
}

// Singleton instance
let blockchainInstance: AcademicBlockchain | null = null;

export function getBlockchain(): AcademicBlockchain {
  if (!blockchainInstance) {
    blockchainInstance = new AcademicBlockchain();
  }
  return blockchainInstance;
}