// Define um "frame" de memória para um escopo
class MemoryFrame {
  private values: Map<string, any> = new Map();
  private parent: MemoryFrame | null;

  constructor(parent: MemoryFrame | null = null) {
    this.parent = parent;
  }

  // Define um valor (variável) neste frame
  public set(name: string, value: any) {
    this.values.set(name, value);
  }

  // Busca um valor, subindo pelos frames "pais" se necessário
  public get(name: string): any {
    let value = this.values.get(name);
    if (value !== undefined) {
      return value;
    }

    if (this.parent) {
      return this.parent.get(name);
    }

    return undefined;
  }
}

// Gerencia a pilha de frames de memória
export class RuntimeMemory {
  private memoryStack: MemoryFrame[] = [];

  constructor() {
    // Inicia com a memória global
    this.memoryStack.push(new MemoryFrame());
  }

  // Retorna o frame de memória atual
  private get currentFrame(): MemoryFrame {
    return this.memoryStack[this.memoryStack.length - 1];
  }

  // Entra em um novo escopo
  public enterScope() {
    this.memoryStack.push(new MemoryFrame(this.currentFrame));
  }

  // Sai do escopo atual
  public exitScope() {
    if (this.memoryStack.length > 1) {
      this.memoryStack.pop();
    }
  }

  // Define uma variável no escopo atual
  public set(name: string, value: any) {
    this.currentFrame.set(name, value);
  }

  // Obtém o valor de uma variável (buscando em todos os escopos)
  public get(name: string): any {
    return this.currentFrame.get(name);
  }
}