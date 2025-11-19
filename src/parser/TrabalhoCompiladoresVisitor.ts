// Generated from grammar/TrabalhoCompiladores.g4 by ANTLR 4.9.0-SNAPSHOT


import { ParseTreeVisitor } from "antlr4ts/tree/ParseTreeVisitor";

import { ProgramContext } from "./TrabalhoCompiladoresParser";
import { ToplevelDeclarationContext } from "./TrabalhoCompiladoresParser";
import { DirectiveContext } from "./TrabalhoCompiladoresParser";
import { FunctionDefinitionContext } from "./TrabalhoCompiladoresParser";
import { ParameterListContext } from "./TrabalhoCompiladoresParser";
import { ParameterContext } from "./TrabalhoCompiladoresParser";
import { BlockContext } from "./TrabalhoCompiladoresParser";
import { DeclarationContext } from "./TrabalhoCompiladoresParser";
import { VariableDeclarationContext } from "./TrabalhoCompiladoresParser";
import { TypeContext } from "./TrabalhoCompiladoresParser";
import { StructOrUnionDeclarationContext } from "./TrabalhoCompiladoresParser";
import { StructOrUnionTypeContext } from "./TrabalhoCompiladoresParser";
import { StatementContext } from "./TrabalhoCompiladoresParser";
import { JumpStatementContext } from "./TrabalhoCompiladoresParser";
import { ExpressionStatementContext } from "./TrabalhoCompiladoresParser";
import { IoStatementContext } from "./TrabalhoCompiladoresParser";
import { SelectionStatementContext } from "./TrabalhoCompiladoresParser";
import { CaseStatementContext } from "./TrabalhoCompiladoresParser";
import { DefaultStatementContext } from "./TrabalhoCompiladoresParser";
import { IterationStatementContext } from "./TrabalhoCompiladoresParser";
import { ExpressionContext } from "./TrabalhoCompiladoresParser";
import { AssignmentExpressionContext } from "./TrabalhoCompiladoresParser";
import { LogicalOrExpressionContext } from "./TrabalhoCompiladoresParser";
import { LogicalAndExpressionContext } from "./TrabalhoCompiladoresParser";
import { EqualityExpressionContext } from "./TrabalhoCompiladoresParser";
import { RelationalExpressionContext } from "./TrabalhoCompiladoresParser";
import { AdditiveExpressionContext } from "./TrabalhoCompiladoresParser";
import { MultiplicativeExpressionContext } from "./TrabalhoCompiladoresParser";
import { UnaryExpressionContext } from "./TrabalhoCompiladoresParser";
import { PostfixExpressionContext } from "./TrabalhoCompiladoresParser";
import { PrimaryExpressionContext } from "./TrabalhoCompiladoresParser";
import { ExpressionListContext } from "./TrabalhoCompiladoresParser";
import { ConstantExpressionContext } from "./TrabalhoCompiladoresParser";
import { ConstantContext } from "./TrabalhoCompiladoresParser";


/**
 * This interface defines a complete generic visitor for a parse tree produced
 * by `TrabalhoCompiladoresParser`.
 *
 * @param <Result> The return type of the visit operation. Use `void` for
 * operations with no return type.
 */
export interface TrabalhoCompiladoresVisitor<Result> extends ParseTreeVisitor<Result> {
	/**
	 * Visit a parse tree produced by `TrabalhoCompiladoresParser.program`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitProgram?: (ctx: ProgramContext) => Result;

	/**
	 * Visit a parse tree produced by `TrabalhoCompiladoresParser.toplevelDeclaration`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitToplevelDeclaration?: (ctx: ToplevelDeclarationContext) => Result;

	/**
	 * Visit a parse tree produced by `TrabalhoCompiladoresParser.directive`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitDirective?: (ctx: DirectiveContext) => Result;

	/**
	 * Visit a parse tree produced by `TrabalhoCompiladoresParser.functionDefinition`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitFunctionDefinition?: (ctx: FunctionDefinitionContext) => Result;

	/**
	 * Visit a parse tree produced by `TrabalhoCompiladoresParser.parameterList`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitParameterList?: (ctx: ParameterListContext) => Result;

	/**
	 * Visit a parse tree produced by `TrabalhoCompiladoresParser.parameter`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitParameter?: (ctx: ParameterContext) => Result;

	/**
	 * Visit a parse tree produced by `TrabalhoCompiladoresParser.block`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitBlock?: (ctx: BlockContext) => Result;

	/**
	 * Visit a parse tree produced by `TrabalhoCompiladoresParser.declaration`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitDeclaration?: (ctx: DeclarationContext) => Result;

	/**
	 * Visit a parse tree produced by `TrabalhoCompiladoresParser.variableDeclaration`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitVariableDeclaration?: (ctx: VariableDeclarationContext) => Result;

	/**
	 * Visit a parse tree produced by `TrabalhoCompiladoresParser.type`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitType?: (ctx: TypeContext) => Result;

	/**
	 * Visit a parse tree produced by `TrabalhoCompiladoresParser.structOrUnionDeclaration`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitStructOrUnionDeclaration?: (ctx: StructOrUnionDeclarationContext) => Result;

	/**
	 * Visit a parse tree produced by `TrabalhoCompiladoresParser.structOrUnionType`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitStructOrUnionType?: (ctx: StructOrUnionTypeContext) => Result;

	/**
	 * Visit a parse tree produced by `TrabalhoCompiladoresParser.statement`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitStatement?: (ctx: StatementContext) => Result;

	/**
	 * Visit a parse tree produced by `TrabalhoCompiladoresParser.jumpStatement`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitJumpStatement?: (ctx: JumpStatementContext) => Result;

	/**
	 * Visit a parse tree produced by `TrabalhoCompiladoresParser.expressionStatement`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitExpressionStatement?: (ctx: ExpressionStatementContext) => Result;

	/**
	 * Visit a parse tree produced by `TrabalhoCompiladoresParser.ioStatement`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitIoStatement?: (ctx: IoStatementContext) => Result;

	/**
	 * Visit a parse tree produced by `TrabalhoCompiladoresParser.selectionStatement`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitSelectionStatement?: (ctx: SelectionStatementContext) => Result;

	/**
	 * Visit a parse tree produced by `TrabalhoCompiladoresParser.caseStatement`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitCaseStatement?: (ctx: CaseStatementContext) => Result;

	/**
	 * Visit a parse tree produced by `TrabalhoCompiladoresParser.defaultStatement`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitDefaultStatement?: (ctx: DefaultStatementContext) => Result;

	/**
	 * Visit a parse tree produced by `TrabalhoCompiladoresParser.iterationStatement`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitIterationStatement?: (ctx: IterationStatementContext) => Result;

	/**
	 * Visit a parse tree produced by `TrabalhoCompiladoresParser.expression`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitExpression?: (ctx: ExpressionContext) => Result;

	/**
	 * Visit a parse tree produced by `TrabalhoCompiladoresParser.assignmentExpression`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitAssignmentExpression?: (ctx: AssignmentExpressionContext) => Result;

	/**
	 * Visit a parse tree produced by `TrabalhoCompiladoresParser.logicalOrExpression`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitLogicalOrExpression?: (ctx: LogicalOrExpressionContext) => Result;

	/**
	 * Visit a parse tree produced by `TrabalhoCompiladoresParser.logicalAndExpression`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitLogicalAndExpression?: (ctx: LogicalAndExpressionContext) => Result;

	/**
	 * Visit a parse tree produced by `TrabalhoCompiladoresParser.equalityExpression`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitEqualityExpression?: (ctx: EqualityExpressionContext) => Result;

	/**
	 * Visit a parse tree produced by `TrabalhoCompiladoresParser.relationalExpression`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitRelationalExpression?: (ctx: RelationalExpressionContext) => Result;

	/**
	 * Visit a parse tree produced by `TrabalhoCompiladoresParser.additiveExpression`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitAdditiveExpression?: (ctx: AdditiveExpressionContext) => Result;

	/**
	 * Visit a parse tree produced by `TrabalhoCompiladoresParser.multiplicativeExpression`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitMultiplicativeExpression?: (ctx: MultiplicativeExpressionContext) => Result;

	/**
	 * Visit a parse tree produced by `TrabalhoCompiladoresParser.unaryExpression`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitUnaryExpression?: (ctx: UnaryExpressionContext) => Result;

	/**
	 * Visit a parse tree produced by `TrabalhoCompiladoresParser.postfixExpression`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitPostfixExpression?: (ctx: PostfixExpressionContext) => Result;

	/**
	 * Visit a parse tree produced by `TrabalhoCompiladoresParser.primaryExpression`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitPrimaryExpression?: (ctx: PrimaryExpressionContext) => Result;

	/**
	 * Visit a parse tree produced by `TrabalhoCompiladoresParser.expressionList`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitExpressionList?: (ctx: ExpressionListContext) => Result;

	/**
	 * Visit a parse tree produced by `TrabalhoCompiladoresParser.constantExpression`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitConstantExpression?: (ctx: ConstantExpressionContext) => Result;

	/**
	 * Visit a parse tree produced by `TrabalhoCompiladoresParser.constant`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitConstant?: (ctx: ConstantContext) => Result;
}

