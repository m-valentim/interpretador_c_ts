export type SymbolKind = "variable" | "function" | "type";

export interface ISymbol {
  name: string;
  type: string;
  kind: SymbolKind;
  paramTypes?: string[]; 
  members?: Scope; 
  isArray?: boolean;
}

export class Scope {
  private symbols: Map<string, ISymbol> = new Map();
  private parent: Scope | null;

  constructor(parent: Scope | null = null) {
    this.parent = parent;
  }

  public define(symbol: ISymbol): boolean {
    if (this.symbols.has(symbol.name)) {
      return false;
    }
    this.symbols.set(symbol.name, symbol);
    return true;
  }

  public resolve(name: string): ISymbol | undefined {
    const symbol = this.symbols.get(name);
    if (symbol) {
      return symbol;
    }
    if (this.parent) {
      return this.parent.resolve(name);
    }
    return undefined;
  }
  
  public getMemberEntries(): IterableIterator<[string, ISymbol]> {
    return this.symbols.entries();
  }
}

export class SymbolTable {
  private scopeStack: Scope[] = [];
  constructor() {
    const globalScope = new Scope();
    this.scopeStack.push(globalScope);
  }
  private get currentScope(): Scope {
    return this.scopeStack[this.scopeStack.length - 1];
  }
  public enterScope(): void {
    const newScope = new Scope(this.currentScope);
    this.scopeStack.push(newScope);
  }
  public exitScope(): void {
    if (this.scopeStack.length > 1) {
      this.scopeStack.pop();
    }
  }
  public define(symbol: ISymbol): boolean {
    return this.currentScope.define(symbol);
  }
  public resolve(name: string): ISymbol | undefined {
    return this.currentScope.resolve(name);
  }
}