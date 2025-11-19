import { AbstractParseTreeVisitor } from "antlr4ts/tree/AbstractParseTreeVisitor";
import { TrabalhoCompiladoresVisitor } from "./parser/TrabalhoCompiladoresVisitor";
import {
  AdditiveExpressionContext,
  AssignmentExpressionContext,
  BlockContext,
  ConstantContext,
  DeclarationContext,
  EqualityExpressionContext,
  ExpressionListContext,
  ExpressionStatementContext,
  FunctionDefinitionContext,
  IoStatementContext,
  IterationStatementContext,
  JumpStatementContext,
  LogicalAndExpressionContext,
  LogicalOrExpressionContext,
  MultiplicativeExpressionContext,
  PostfixExpressionContext,
  PrimaryExpressionContext,
  ProgramContext,
  RelationalExpressionContext,
  SelectionStatementContext,
  StatementContext,
  UnaryExpressionContext,
  VariableDeclarationContext,
  TypeContext,
  DirectiveContext,
} from "./parser/TrabalhoCompiladoresParser";
import { RuntimeMemory } from "./RuntimeMemory";
import { ReturnValue } from "./ReturnValue";
import { SymbolTable } from "./SymbolTable";
import * as fs from "fs";

/**
 * Instância de Estrutura ou União.
 * Se for Union (isUnion = true), usamos 'unionValue' para simular memória compartilhada.
 */

class StructInstance {
  public members: Map<string, any> = new Map();
  public isUnion: boolean = false;
  private unionValue: any = null;

  constructor(isUnion: boolean = false) {
    this.isUnion = isUnion;
  }

  setUnionValue(val: any) {
    this.unionValue = val;
  }

  getUnionValue() {
    return this.unionValue;
  }
}

// Representa uma referência de memória (L-Value) para atribuição.

interface IMemoryReference {
  get: () => any;
  set: (value: any) => void;
}

export class Interpreter
  extends AbstractParseTreeVisitor<any>
  implements TrabalhoCompiladoresVisitor<any>
{
  private memory = new RuntimeMemory();
  private symbolTable: SymbolTable;

  constructor(symbolTable: SymbolTable) {
    super();
    this.symbolTable = symbolTable;
  }

  protected defaultResult() {
    return 0;
  }

  //Verifica se um valor é "verdadeiro"

  private isTruthy(value: any): boolean {
    return ![0, null, undefined, false].includes(value);
  }

  //Lê do console de forma síncrona para simular scanf/gets

  private readSync(): string {
    const buffer = Buffer.alloc(1024);
    let bytesRead = 0;
    try {
      bytesRead = fs.readSync(0, buffer, 0, 1024, null);
    } catch (e) {
      return "";
    }
    if (bytesRead === 0) return "";
    return buffer.toString("utf-8", 0, bytesRead).trim();
  }

  //Formata string similar ao printf do C (%d, %f, %s)

  private formatString(fmt: string, args: any[]): string {
    let argIndex = 0;
    return fmt.replace(/%[dfsc]/g, (match) => {
      const val = args[argIndex++];
      return val !== undefined ? String(val) : match;
    });
  }

  //Executa uma função definida pelo usuário
   
  private executeFunction(funcNode: FunctionDefinitionContext, args: any[]): any {
    this.memory.enterScope();
    const paramList = funcNode.parameterList();
    if (paramList) {
      paramList.parameter().forEach((param, i) => {
        this.memory.set(param.ID().text, args[i]);
      });
    }
    let returnValue: any = null;
    try {
      this.visit(funcNode.block());
    } catch (e) {
      if (e instanceof ReturnValue) {
        returnValue = e.value;
      } else {
        throw e;
      }
    }
    this.memory.exitScope();
    return returnValue;
  }

  // --- Lógica de L-Value (Escrita em Memória) ---
  
  private visitLValue(ctx: PostfixExpressionContext | PrimaryExpressionContext): IMemoryReference {
    // Caso 1: Postfix (Arrays e Membros)
    if (ctx instanceof PostfixExpressionContext) {
      // 1a: Acesso a membro (.x)
      if (ctx.DOT().length > 0) {
        const baseRef = this.visitLValue(ctx.primaryExpression());
        const baseInstance = baseRef.get();
        const memberName = ctx.ID(0)!.text;

        if (!(baseInstance instanceof StructInstance)) {
          throw new Error(`ERRO: Tentando acessar membro "${memberName}" em algo que não é um struct/union.`);
        }

        if (baseInstance.isUnion) {
            return {
                get: () => baseInstance.getUnionValue(),
                set: (value) => baseInstance.setUnionValue(value)
            };
        }
        
        return {
          get: () => baseInstance.members.get(memberName),
          set: (value) => baseInstance.members.set(memberName, value),
        };
      }
      // 1b: Acesso a Array ([i])
      else if (ctx.LBRACK().length > 0) {
        const base = this.visit(ctx.primaryExpression());
        const index = this.visit(ctx.expression(0)!);
        if (!Array.isArray(base)) {
          throw new Error(`ERRO: Tentando indexar algo que não é um array.`);
        }
        return {
          get: () => base[index],
          set: (value) => { base[index] = value; },
        };
      }
      // 1c: Pass-through (ex: i no loop for)
      else {
          return this.visitLValue(ctx.primaryExpression());
      }
    }

    // Caso 2: Primary (ID simples)
    if (ctx instanceof PrimaryExpressionContext) {
      if (ctx.ID()) {
        const varName = ctx.ID()!.text;
        return {
          get: () => this.memory.get(varName),
          set: (value) => this.memory.set(varName, value),
        };
      }
    }
    
    throw new Error(`ERRO: Lado esquerdo da atribuição inválido.`);
  }

  // --- Visitors Principais ---

  visitProgram(ctx: ProgramContext): any {
    // 1. Pré-passagem: #define
    for (const decl of ctx.toplevelDeclaration()) {
      if (decl.directive()) this.visit(decl.directive()!);
    }
    // 2. Registra funções
    for (const decl of ctx.toplevelDeclaration()) {
      if (decl.functionDefinition()) this.visit(decl.functionDefinition()!);
    }
    // 3. Executa globais
    for (const decl of ctx.toplevelDeclaration()) {
      if (decl.declaration()) this.visit(decl.declaration()!);
    }
    // 4. Executa main
    const mainFunction = this.memory.get("main");
    if (mainFunction && mainFunction instanceof FunctionDefinitionContext) {
      this.executeFunction(mainFunction, []);
    } else {
      console.warn("Aviso: Função 'main' não encontrada.");
    }
    return 0;
  }

  visitDirective(ctx: DirectiveContext): any {
    if (ctx.DEFINE()) {
      const name = ctx.ID()!.text;
      const value = this.visit(ctx.expression()!);
      this.memory.set(name, value);
      console.log(`[Interpretador] Definiu (define): ${name} = ${value}`);
    }
    return null;
  }

  visitFunctionDefinition(ctx: FunctionDefinitionContext): any {
    this.memory.set(ctx.ID().text, ctx);
    return null;
  }
  
  visitDeclaration(ctx: DeclarationContext): any {
    if (ctx.variableDeclaration()) {
      return this.visit(ctx.variableDeclaration()!);
    }
    return null;
  }

  visitVariableDeclaration(ctx: VariableDeclarationContext): any {
    const varName = ctx.ID().text;
    let value: any = null;
    const typeName = this.visitType(ctx.type());
    const typeSymbol = this.symbolTable.resolve(typeName);

    if (typeSymbol && typeSymbol.kind === "type" && (typeSymbol.type === "struct" || typeSymbol.type === "union")) {
      const isUnion = (typeSymbol.type === "union");
      value = new StructInstance(isUnion);
      if (!isUnion) {
          for (const [key] of typeSymbol.members!.getMemberEntries()) {
            (value as StructInstance).members.set(key, null);
          }
      }
    }

    const assignExprs = ctx.expression();
    if (ctx.LBRACK().length > 0) {
        let size = 0;
        if (assignExprs.length > 0 && !ctx.ASSIGN()) {
            size = this.visit(assignExprs[0]);
            value = new Array(size);
        } else {
            value = []; 
        }
    }

    if (ctx.ASSIGN()) {
      value = this.visit(assignExprs[assignExprs.length - 1]);
    }
    
    this.memory.set(varName, value);
    return value;
  }

  visitType(ctx: any): string {
    if (ctx.INT()) return "int";
    if (ctx.FLOAT()) return "float";
    if (ctx.CHAR()) return "char";
    if (ctx.STRING()) return "string";
    if (ctx.structOrUnionType()) return ctx.structOrUnionType()!.ID().text;
    return "unknown";
  }

  visitBlock(ctx: BlockContext): any {
    for (const stmt of ctx.statement()) {
      this.visit(stmt);
    }
    return null;
  }

  visitStatement(ctx: StatementContext): any {
    if (ctx.ioStatement()) return this.visit(ctx.ioStatement()!);
    if (ctx.declaration()) return this.visit(ctx.declaration()!);
    if (ctx.expressionStatement()) return this.visit(ctx.expressionStatement()!);
    if (ctx.jumpStatement()) return this.visit(ctx.jumpStatement()!);
    if (ctx.selectionStatement()) return this.visit(ctx.selectionStatement()!);
    if (ctx.iterationStatement()) return this.visit(ctx.iterationStatement()!);
    if (ctx.block()) return this.visit(ctx.block()!);
    return null;
  }

  // --- Controle de Fluxo ---

  visitSelectionStatement(ctx: SelectionStatementContext): any {
    if (ctx.IF()) {
      const conditionValue = this.visit(ctx.expression()!);
      if (this.isTruthy(conditionValue)) {
        this.visit(ctx.statement(0));
      } else if (ctx.ELSE()) {
        this.visit(ctx.statement(1));
      }
    } else if (ctx.SWITCH()) {
      const switchValue = this.visit(ctx.expression()!);
      let matched = false;
      for (const caseCtx of ctx.caseStatement()) {
        const caseValue = this.visit(caseCtx.constantExpression());
        if (switchValue === caseValue) {
          matched = true;
          for (const stmt of caseCtx.statement()) this.visit(stmt);
          break;
        }
      }
      if (!matched && ctx.defaultStatement()) {
        for (const stmt of ctx.defaultStatement()!.statement()) this.visit(stmt);
      }
    }
    return null;
  }

  visitIterationStatement(ctx: IterationStatementContext): any {
    if (ctx.WHILE()) {
      while (this.isTruthy(this.visit(ctx.expression()!))) {
        this.visit(ctx.statement());
      }
    } 
    else if (ctx.DO()) {
      do {
          this.visit(ctx.statement());
      } while (this.isTruthy(this.visit(ctx.expression()!)));
    }
    else if (ctx.FOR()) {
      this.visit(ctx.expressionStatement(0));
      while (true) {
        const conditionExpr = ctx.expressionStatement(1).expression();
        let conditionValue = true;
        if (conditionExpr) conditionValue = this.isTruthy(this.visit(conditionExpr));
        if (!conditionValue) break;
        this.visit(ctx.statement());
        if (ctx.expression()) this.visit(ctx.expression()!);
      }
    }
    return null;
  }

  visitIoStatement(ctx: IoStatementContext): any {
    if (ctx.PRINTF()) {
      const argsCtx = ctx.expressionList()?.expression() ?? [];
      const args = argsCtx.map(arg => this.visit(arg));
      
      if (args.length > 0 && typeof args[0] === 'string' && args[0].includes('%')) {
          const fmt = args[0];
          const params = args.slice(1);
          console.log(this.formatString(fmt, params));
      } else {
          console.log(...args);
      }
    }
    else if (ctx.PUTS()) {
      const args = ctx.expressionList()?.expression() ?? [];
      const values = args.map(arg => this.visit(arg));
      console.log(values.join(' ')); 
    }
    else if (ctx.SCANF() || ctx.GETS()) {
        const argsCtx = ctx.expressionList()?.expression() ?? [];
        const inputStr = this.readSync();
        
        if (ctx.GETS() && argsCtx.length > 0) {
             const varName = argsCtx[0].text; 
             this.memory.set(varName, inputStr);
        }
        else if (ctx.SCANF()) {
            const inputs = inputStr.split(/\s+/);
            let inputIndex = 0;
            for (let i = 1; i < argsCtx.length; i++) {
                const varName = argsCtx[i].text;
                let val: any = inputs[inputIndex++] || "";
                if (!isNaN(Number(val))) val = Number(val);
                this.memory.set(varName, val);
            }
        }
    }
    return null;
  }

  visitJumpStatement(ctx: JumpStatementContext): any {
    if (ctx.RETURN()) {
      let value = null;
      if (ctx.expression()) value = this.visit(ctx.expression()!);
      throw new ReturnValue(value);
    }
    return null;
  }

  visitExpressionStatement(ctx: ExpressionStatementContext): any {
    return this.visit(ctx.expression()!);
  }

  visitAssignmentExpression(ctx: AssignmentExpressionContext): any {
    if (ctx.logicalOrExpression()) {
      return this.visit(ctx.logicalOrExpression()!);
    }
    const lvalueRef = this.visitLValue(ctx.unaryExpression()!.postfixExpression()!);
    const value = this.visit(ctx.assignmentExpression()!);
    lvalueRef.set(value);
    return value;
  }

  // --- Expressões Lógicas e Matemáticas ---
  
  visitLogicalOrExpression(ctx: LogicalOrExpressionContext): any {
    let left = this.visit(ctx.logicalAndExpression(0));
    for (let i = 1; i < ctx.logicalAndExpression().length; i++) {
      let right = this.visit(ctx.logicalAndExpression(i));
      left = this.isTruthy(left) || this.isTruthy(right);
    }
    return left;
  }

  visitLogicalAndExpression(ctx: LogicalAndExpressionContext): any {
    let left = this.visit(ctx.equalityExpression(0));
    for (let i = 1; i < ctx.equalityExpression().length; i++) {
      let right = this.visit(ctx.equalityExpression(i));
      left = this.isTruthy(left) && this.isTruthy(right);
    }
    return left;
  }

  visitEqualityExpression(ctx: EqualityExpressionContext): any {
    let left = this.visit(ctx.relationalExpression(0));
    if (ctx.relationalExpression().length > 1) {
      for (let i = 1; i < ctx.relationalExpression().length; i++) {
        const right = this.visit(ctx.relationalExpression(i));
        const op = ctx.getChild(i * 2 - 1).text;
        if (op === '==') left = left == right;
        else left = left != right;
      }
    }
    return left;
  }

  visitRelationalExpression(ctx: RelationalExpressionContext): any {
    let left = this.visit(ctx.additiveExpression(0));
    if (ctx.additiveExpression().length > 1) {
      for (let i = 1; i < ctx.additiveExpression().length; i++) {
        const right = this.visit(ctx.additiveExpression(i));
        const op = ctx.getChild(i * 2 - 1).text;
        if (op === '<') left = left < right;
        else if (op === '>') left = left > right;
        else if (op === '<=') left = left <= right;
        else if (op === '>=') left = left >= right;
      }
    }
    return left; 
  }

  visitAdditiveExpression(ctx: AdditiveExpressionContext): any {
    let left = this.visit(ctx.multiplicativeExpression(0));
    for (let i = 1; i < ctx.multiplicativeExpression().length; i++) {
      const right = this.visit(ctx.multiplicativeExpression(i));
      const op = ctx.children![i * 2 - 1].text;
      if (op === "+") left = left + right; else left = left - right;
    }
    return left;
  }

  visitMultiplicativeExpression(ctx: MultiplicativeExpressionContext): any {
    let left = this.visit(ctx.unaryExpression(0));
    for (let i = 1; i < ctx.unaryExpression().length; i++) {
      const right = this.visit(ctx.unaryExpression(i));
      const op = ctx.children![i * 2 - 1].text;
      if (op === "*") left = left * right;
      else if (op === "/") left = left / right;
      else left = left % right;
    }
    return left;
  }

  visitUnaryExpression(ctx: UnaryExpressionContext): any {
    if (ctx.ADD() || ctx.SUB() || ctx.LOGICAL_NOT()) {
      const value = this.visit(ctx.unaryExpression()!);
      if (ctx.SUB()) return -value;
      if (ctx.LOGICAL_NOT()) return !this.isTruthy(value);
      return value;
    }
    return this.visit(ctx.postfixExpression()!);
  }

  visitPostfixExpression(ctx: PostfixExpressionContext): any {
    let currentVal: any;
    if (ctx.primaryExpression().ID()) {
        const varName = ctx.primaryExpression().ID()!.text;
        currentVal = this.memory.get(varName);
    } else {
        currentVal = this.visit(ctx.primaryExpression());
    }

    let childIndex = 1;
    let exprIndex = 0;
    while (childIndex < ctx.childCount) {
      const operator = ctx.getChild(childIndex);
      if (operator.text === '.') {
        childIndex++;
        const memberName = ctx.getChild(childIndex).text;
        if (!(currentVal instanceof StructInstance)) {
          console.error(`ERRO: Tentando ler membro "${memberName}" em algo que não é um struct/union.`);
          return null;
        }
        if (currentVal.isUnion) {
            currentVal = currentVal.getUnionValue();
        } else {
            currentVal = currentVal.members.get(memberName);
        }
        childIndex++;
      } 
      else if (operator.text === '[') {
        childIndex++;
        const index = this.visit(ctx.expression(exprIndex)!);
        if (!Array.isArray(currentVal)) {
          console.error(`ERRO: Tentando indexar algo que não é um array.`);
          return null;
        }
        currentVal = currentVal[index];
        childIndex += 2;
        exprIndex++;
      }
      else if (operator.text === '(') {
        if (!(currentVal instanceof FunctionDefinitionContext)) {
          console.error(`ERRO: "${ctx.primaryExpression().text}" não é uma função.`);
          return null;
        }
        const funcNode = currentVal as FunctionDefinitionContext;
        const args: any[] = [];
        childIndex++;
        const argNode = ctx.getChild(childIndex);
        if (argNode instanceof ExpressionListContext) {
          args.push(...argNode.expression().map(expr => this.visit(expr)));
          childIndex++;
        }
        childIndex++;
        currentVal = this.executeFunction(funcNode, args);
      } else {
        break;
      }
    }
    return currentVal;
  }

  visitPrimaryExpression(ctx: PrimaryExpressionContext): any {
    if (ctx.ID()) {
      const varName = ctx.ID()!.text;
      const value = this.memory.get(varName);
      return value;
    }
    if (ctx.constant()) {
      return this.visit(ctx.constant()!);
    }
    if (ctx.expression()) {
      return this.visit(ctx.expression()!);
    }
    if (ctx.STRING_LITERAL()) {
      return ctx.STRING_LITERAL()!.text.slice(1, -1);
    }
    return null;
  }

  visitConstant(ctx: ConstantContext): any {
    if (ctx.INT_CONSTANT()) return parseInt(ctx.INT_CONSTANT()!.text);
    if (ctx.FLOAT_CONSTANT()) return parseFloat(ctx.FLOAT_CONSTANT()!.text);
    if (ctx.CHAR_LITERAL()) return ctx.CHAR_LITERAL()!.text.slice(1, -1);
    return null;
  }
}