import { TrabalhoCompiladoresVisitor } from "./parser/TrabalhoCompiladoresVisitor";
import { AbstractParseTreeVisitor } from "antlr4ts/tree/AbstractParseTreeVisitor";
import {
  VariableDeclarationContext,
  PrimaryExpressionContext,
  ConstantContext,
  AdditiveExpressionContext,
  MultiplicativeExpressionContext,
  RelationalExpressionContext,
  EqualityExpressionContext,
  LogicalAndExpressionContext,
  LogicalOrExpressionContext,
  FunctionDefinitionContext,
  ParameterContext,
  JumpStatementContext,
  SelectionStatementContext,
  IterationStatementContext,
  StructOrUnionDeclarationContext,
  TypeContext,
  PostfixExpressionContext,
  ExpressionListContext,
  CaseStatementContext,
  DirectiveContext,
  UnaryExpressionContext,
} from "./parser/TrabalhoCompiladoresParser";
import { SymbolTable, ISymbol, Scope } from "./SymbolTable";

export class SemanticAnalyzer
  extends AbstractParseTreeVisitor<string | null>
  implements TrabalhoCompiladoresVisitor<string | null>
{
  // 'public' para o index.ts poder acessar
  public symbolTable: SymbolTable; 
  private currentFunctionReturnType: string | null = null;

  constructor() {
    super();
    this.symbolTable = new SymbolTable();
  }

  protected defaultResult() { return null; }
  private logError(message: string) { console.error(`ERRO SEMÂNTICO: ${message}`); }
  private isNumeric(type: string | null): type is "int" | "float" { return type === "int" || type === "float"; }
  
  private getTypeNameFromContext(ctx: TypeContext): string {
    if (ctx.INT()) return "int";
    if (ctx.FLOAT()) return "float";
    if (ctx.CHAR()) return "char";
    if (ctx.STRING()) return "string";
    if (ctx.structOrUnionType()) {
      return ctx.structOrUnionType()!.ID().text;
    }
    return "unknown";
  }
  // --- Métodos de Visita para Diretivas ---
  visitDirective(ctx: DirectiveContext): string | null {
    if (ctx.DEFINE()) {
      const name = ctx.ID()!.text;
      // Analisa a expressão para descobrir seu tipo
      const type = this.visit(ctx.expression()!);

      if (!type) {
        this.logError(`Expressão inválida para #define "${name}".`);
        return null;
      }

      // Define a constante na tabela de símbolos (trata como variável)
      const success = this.symbolTable.define({
        name: name,
        type: type,
        kind: "variable", // Trata #define como uma constante/variável
        isArray: false,
      });

      if (!success) {
        this.logError(`Símbolo "${name}" já definido.`);
      }
      
      console.log(`[Análise Semântica] Definiu (define): ${name} do tipo ${type}`);
    }
    return null;
  }

  // --- Métodos de Visita para Tipos (Structs) ---
  visitStructOrUnionDeclaration(ctx: StructOrUnionDeclarationContext): string | null {
    const structName = ctx.ID()!.text;
    const structType = ctx.STRUCT() ? "struct" : "union";
    const membersScope = new Scope();
    
    for (const varDecl of ctx.variableDeclaration()) {
      const typeName = this.getTypeNameFromContext(varDecl.type());
      const varName = varDecl.ID().text;
      const isArray = varDecl.LBRACK().length > 0;
      membersScope.define({
        name: varName,
        type: typeName,
        kind: "variable",
        isArray: isArray,
      });
    }
    
    const success = this.symbolTable.define({
      name: structName,
      type: structType,
      kind: "type",
      members: membersScope,
    });
    
    if (!success) {
      this.logError(`Tipo "${structName}" já foi definido.`);
    }
    console.log(`[Análise Semântica] Definiu tipo: ${structType} ${structName}`);
    return null;
  }

  // --- Métodos de Visita para Funções e Variáveis ---
  visitFunctionDefinition(ctx: FunctionDefinitionContext): string | null {
    const funcName = ctx.ID().text;
    const returnType = ctx.type() ? ctx.type()!.text : ctx.VOID()!.text;
    this.currentFunctionReturnType = returnType;
    
    const paramTypes: string[] = [];
    if (ctx.parameterList()) {
      for (const param of ctx.parameterList()!.parameter()) {
        paramTypes.push(this.getTypeNameFromContext(param.type()));
      }
    }
    
    const success = this.symbolTable.define({
      name: funcName,
      type: returnType,
      kind: "function",
      paramTypes: paramTypes,
    });
    
    if (!success) {
      this.logError(`Função "${funcName}" já declarada.`);
    }
    
    console.log(`[Análise Semântica] Entrando no escopo da função: ${funcName}`);
    this.symbolTable.enterScope();
    
    if (ctx.parameterList()) {
      for (const param of ctx.parameterList()!.parameter()) {
        this.symbolTable.define({
          name: param.ID().text,
          type: this.getTypeNameFromContext(param.type()),
          kind: "variable",
          isArray: param.LBRACK().length > 0,
        });
      }
    }
    
    this.visit(ctx.block());
    this.symbolTable.exitScope();
    console.log(`[Análise Semântica] Saindo do escopo da função: ${funcName}`);
    this.currentFunctionReturnType = null;
    return null;
  }

  visitVariableDeclaration(ctx: VariableDeclarationContext): string | null {
    const varTypeName = this.getTypeNameFromContext(ctx.type());
    const varName = ctx.ID().text;
    const isArray = ctx.LBRACK().length > 0;
    
    const isPrimitive = ["int", "float", "char", "string"].includes(varTypeName);
    if (!isPrimitive) {
      const typeSymbol = this.symbolTable.resolve(varTypeName);
      if (!typeSymbol || typeSymbol.kind !== "type") {
        this.logError(`Tipo desconhecido "${varTypeName}".`);
      }
    }
    
    const success = this.symbolTable.define({
      name: varName,
      type: varTypeName,
      kind: "variable",
      isArray: isArray,
    });
    if (!success) {
      this.logError(`Variável "${varName}" já declarada *neste escopo*.`);
    }
    
    const assignExprs = ctx.expression();
    if (assignExprs.length > 0) {
      let initExpression = assignExprs[assignExprs.length - 1];
      
      if (isArray && !ctx.ASSIGN()) {
          const sizeExpr = assignExprs[0];
          const sizeType = this.visit(sizeExpr);
          if (sizeType !== "int") {
            this.logError(`Tamanho do array "${varName}" deve ser 'int', mas recebeu '${sizeType}'.`);
          }
      }
      
      if (ctx.ASSIGN()) {
        const expressionType = this.visit(initExpression);
        if (isPrimitive && expressionType && varTypeName !== expressionType) {
          this.logError(
            `Tipo incompatível na declaração de "${varName}". Esperava "${varTypeName}" mas recebeu "${expressionType}".`
          );
        }
      }
    }
    
    console.log(`[Análise Semântica] Declarou variável: ${varName} do tipo ${varTypeName}${isArray ? '[]' : ''}`);
    return null;
  }

  // --- Métodos de Controle de Fluxo (com 'switch') ---
  visitJumpStatement(ctx: JumpStatementContext): string | null {
    if (ctx.RETURN()) {
      const expression = ctx.expression();
      if (!expression) {
        if (this.currentFunctionReturnType && this.currentFunctionReturnType !== "void") {
          this.logError(`'return' sem valor em uma função que deve retornar "${this.currentFunctionReturnType}".`);
        }
        return null;
      }
      const returnType = this.visit(expression);
      if (this.currentFunctionReturnType === "void") {
        this.logError(`'return' com valor em uma função "void".`);
        return null;
      }
      if (returnType !== this.currentFunctionReturnType) {
        this.logError(`Tipo de retorno incompatível. Esperava "${this.currentFunctionReturnType}" mas recebeu "${returnType}".`);
      }
    }
    return null;
  }

  visitSelectionStatement(ctx: SelectionStatementContext): string | null {
    if (ctx.IF()) {
      const conditionType = this.visit(ctx.expression()!);
      if (conditionType !== "bool") {
        this.logError(`A condição do "if" deve ser booleana ("bool"), mas recebeu "${conditionType}".`);
      }
      this.visit(ctx.statement(0));
      if (ctx.ELSE()) {
        this.visit(ctx.statement(1));
      }
    } 
    else if (ctx.SWITCH()) {
      const switchType = this.visit(ctx.expression()!);
      if (!this.isNumeric(switchType)) {
        this.logError(`Expressão do "switch" deve ser de tipo numérico, mas recebeu "${switchType}".`);
      }

      for (const caseCtx of ctx.caseStatement()) {
        const caseType = this.visit(caseCtx.constantExpression());
        if (switchType !== caseType) {
          this.logError(`Tipo do "case" (${caseType}) é incompatível com o tipo do "switch" (${switchType}).`);
        }
        for (const stmt of caseCtx.statement()) {
          this.visit(stmt);
        }
      }

      if (ctx.defaultStatement()) {
        for (const stmt of ctx.defaultStatement()!.statement()) {
          this.visit(stmt);
        }
      }
    }
    return null;
  }

  visitIterationStatement(ctx: IterationStatementContext): string | null {
    if (ctx.WHILE()) {
      const conditionType = this.visit(ctx.expression()!);
      if (conditionType !== "bool") {
        this.logError(`A condição do "while" deve ser booleana ("bool"), mas recebeu "${conditionType}".`);
      }
      this.visit(ctx.statement());
    } else if (ctx.DO()) {
      this.visit(ctx.statement());
      const conditionType = this.visit(ctx.expression()!);
      if (conditionType !== "bool") {
        this.logError(`A condição do "do...while" deve ser booleana ("bool"), mas recebeu "${conditionType}".`);
      }
    } else if (ctx.FOR()) {
      this.visit(ctx.expressionStatement(0));
      const conditionExpr = ctx.expressionStatement(1).expression();
      if (conditionExpr) {
        const conditionType = this.visit(conditionExpr);
        if (conditionType !== "bool") {
          this.logError(`A condição do "for" deve ser booleana ("bool"), mas recebeu "${conditionType}".`);
        }
      }
      if (ctx.expression()) {
        this.visit(ctx.expression()!);
      }
      this.visit(ctx.statement());
    }
    return null;
  }

  // --- Métodos de Expressão ---

  visitLogicalOrExpression(ctx: LogicalOrExpressionContext): string | null {
    let currentType = this.visit(ctx.logicalAndExpression(0));
    if (ctx.logicalAndExpression().length > 1) {
      for (let i = 1; i < ctx.logicalAndExpression().length; i++) {
        const rightType = this.visit(ctx.logicalAndExpression(i));
        if (currentType !== "bool" || rightType !== "bool") this.logError(`Operação "||" espera operandos booleanos.`);
        currentType = "bool"; 
      }
      return "bool"; 
    }
    return currentType;
  }

  visitLogicalAndExpression(ctx: LogicalAndExpressionContext): string | null {
    let currentType = this.visit(ctx.equalityExpression(0));
    if (ctx.equalityExpression().length > 1) {
      for (let i = 1; i < ctx.equalityExpression().length; i++) {
        const rightType = this.visit(ctx.equalityExpression(i));
        if (currentType !== "bool" || rightType !== "bool") this.logError(`Operação "&&" espera operandos booleanos.`);
        currentType = "bool";
      }
      return "bool";
    }
    return currentType;
  }

  visitEqualityExpression(ctx: EqualityExpressionContext): string | null {
    let currentType = this.visit(ctx.relationalExpression(0));
    if (ctx.relationalExpression().length > 1) {
      for (let i = 1; i < ctx.relationalExpression().length; i++) {
        const rightType = this.visit(ctx.relationalExpression(i));
        if (currentType !== rightType) this.logError(`Comparação de igualdade entre tipos incompatíveis.`);
        currentType = "bool";
      }
      return "bool"; 
    }
    return currentType;
  }

  visitRelationalExpression(ctx: RelationalExpressionContext): string | null {
    let currentType = this.visit(ctx.additiveExpression(0));
    if (ctx.additiveExpression().length > 1) {
      for (let i = 1; i < ctx.additiveExpression().length; i++) {
        const rightType = this.visit(ctx.additiveExpression(i));
        if (!this.isNumeric(currentType) || !this.isNumeric(rightType)) this.logError(`Comparação relacional espera operandos numéricos.`);
        currentType = "bool";
      }
      return "bool";
    }
    return currentType; 
  }

  visitAdditiveExpression(ctx: AdditiveExpressionContext): string | null {
    let currentType = this.visit(ctx.multiplicativeExpression(0));
    for (let i = 1; i < ctx.multiplicativeExpression().length; i++) {
      const rightType = this.visit(ctx.multiplicativeExpression(i));
      const op = ctx.children![i * 2 - 1].text;
      if (!this.isNumeric(currentType) || !this.isNumeric(rightType)) {
        this.logError(`Operação "${op}" espera operandos numéricos, mas recebeu "${currentType}" e "${rightType}".`);
        return null;
      }
      if (currentType === "float" || rightType === "float") currentType = "float"; else currentType = "int";
    }
    return currentType;
  }

  visitMultiplicativeExpression(ctx: MultiplicativeExpressionContext): string | null {
    let currentType = this.visit(ctx.unaryExpression(0));
    for (let i = 1; i < ctx.unaryExpression().length; i++) {
      const rightType = this.visit(ctx.unaryExpression(i));
      const op = ctx.children![i * 2 - 1].text;
      if (!this.isNumeric(currentType) || !this.isNumeric(rightType)) {
        this.logError(`Operação "${op}" espera operandos numéricos, mas recebeu "${currentType}" e "${rightType}".`);
        return null;
      }
      if (currentType === "float" || rightType === "float") currentType = "float"; else currentType = "int";
    }
    return currentType;
  }

  visitUnaryExpression(ctx: UnaryExpressionContext): any {
    if (ctx.ADD() || ctx.SUB() || ctx.LOGICAL_NOT()) {
      const value = this.visit(ctx.unaryExpression()!);
      if (ctx.SUB()) return value;
      if (ctx.LOGICAL_NOT()) return "bool";
      return value;
    }
    return this.visit(ctx.postfixExpression()!);
  }

  visitPostfixExpression(ctx: PostfixExpressionContext): string | null {
    let currentType = this.visit(ctx.primaryExpression());
    let primaryText = ctx.primaryExpression().text;
    let primarySymbol = this.symbolTable.resolve(primaryText);

    let opIndex = 0;
    let exprIndex = 0;

    while (opIndex < (ctx.childCount - 1) / 2) {
      const operator = ctx.getChild(opIndex * 2 + 1);

      if (operator.text === '.') {
        const memberName = ctx.ID(opIndex)!.text;
        if (!currentType) { return null; }
        const typeSymbol = this.symbolTable.resolve(currentType);
        if (!typeSymbol || typeSymbol.kind !== "type" || !typeSymbol.members) { this.logError(`Tipo "${currentType}" não é um struct ou não tem membros.`); return null; }
        const memberSymbol = typeSymbol.members.resolve(memberName);
        if (!memberSymbol) { this.logError(`Struct "${currentType}" não tem membro chamado "${memberName}".`); return null; }
        currentType = memberSymbol.type;
        primarySymbol = memberSymbol;
      } 
      else if (operator.text === '[') {
        if (!primarySymbol || !primarySymbol.isArray) { this.logError(`Tentando indexar "${primaryText}" que não é um array.`); return null; }
        const indexExpr = ctx.expression(exprIndex)!;
        const indexType = this.visit(indexExpr);
        if (indexType !== "int") { this.logError(`Índice do array deve ser "int", mas recebeu "${indexType}".`); }
        currentType = primarySymbol.type;
        primarySymbol = undefined;
        exprIndex++;
      }
      else if (operator.text === '(') {
        if (!primarySymbol || primarySymbol.kind !== "function") { this.logError(`"${primaryText}" não é uma função.`); return null; }
        currentType = primarySymbol.type;
        primarySymbol = undefined;
      }
      opIndex++;
    }
    return currentType;
  }

  visitPrimaryExpression(ctx: PrimaryExpressionContext): string | null {
    if (ctx.ID()) {
      const name = ctx.ID()!.text;
      const symbol = this.symbolTable.resolve(name);
      if (!symbol) { this.logError(`Variável ou função "${name}" não foi declarada.`); return null; }
      if (symbol.kind === "variable") return symbol.type;
      if (symbol.kind === "function") return symbol.name;
    }
    if (ctx.constant()) return this.visit(ctx.constant()!);
    if (ctx.expression()) return this.visit(ctx.expression()!);
    if (ctx.STRING_LITERAL()) return "string";
    return null;
  }

  visitConstant(ctx: ConstantContext): string | null {
    if (ctx.INT_CONSTANT()) return "int";
    if (ctx.FLOAT_CONSTANT()) return "float";
    if (ctx.CHAR_LITERAL()) return "char";
    return null;
  }
}