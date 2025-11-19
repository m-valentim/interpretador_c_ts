// Generated from grammar/TrabalhoCompiladores.g4 by ANTLR 4.9.0-SNAPSHOT


import { ParseTreeListener } from "antlr4ts/tree/ParseTreeListener";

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
 * This interface defines a complete listener for a parse tree produced by
 * `TrabalhoCompiladoresParser`.
 */
export interface TrabalhoCompiladoresListener extends ParseTreeListener {
	/**
	 * Enter a parse tree produced by `TrabalhoCompiladoresParser.program`.
	 * @param ctx the parse tree
	 */
	enterProgram?: (ctx: ProgramContext) => void;
	/**
	 * Exit a parse tree produced by `TrabalhoCompiladoresParser.program`.
	 * @param ctx the parse tree
	 */
	exitProgram?: (ctx: ProgramContext) => void;

	/**
	 * Enter a parse tree produced by `TrabalhoCompiladoresParser.toplevelDeclaration`.
	 * @param ctx the parse tree
	 */
	enterToplevelDeclaration?: (ctx: ToplevelDeclarationContext) => void;
	/**
	 * Exit a parse tree produced by `TrabalhoCompiladoresParser.toplevelDeclaration`.
	 * @param ctx the parse tree
	 */
	exitToplevelDeclaration?: (ctx: ToplevelDeclarationContext) => void;

	/**
	 * Enter a parse tree produced by `TrabalhoCompiladoresParser.directive`.
	 * @param ctx the parse tree
	 */
	enterDirective?: (ctx: DirectiveContext) => void;
	/**
	 * Exit a parse tree produced by `TrabalhoCompiladoresParser.directive`.
	 * @param ctx the parse tree
	 */
	exitDirective?: (ctx: DirectiveContext) => void;

	/**
	 * Enter a parse tree produced by `TrabalhoCompiladoresParser.functionDefinition`.
	 * @param ctx the parse tree
	 */
	enterFunctionDefinition?: (ctx: FunctionDefinitionContext) => void;
	/**
	 * Exit a parse tree produced by `TrabalhoCompiladoresParser.functionDefinition`.
	 * @param ctx the parse tree
	 */
	exitFunctionDefinition?: (ctx: FunctionDefinitionContext) => void;

	/**
	 * Enter a parse tree produced by `TrabalhoCompiladoresParser.parameterList`.
	 * @param ctx the parse tree
	 */
	enterParameterList?: (ctx: ParameterListContext) => void;
	/**
	 * Exit a parse tree produced by `TrabalhoCompiladoresParser.parameterList`.
	 * @param ctx the parse tree
	 */
	exitParameterList?: (ctx: ParameterListContext) => void;

	/**
	 * Enter a parse tree produced by `TrabalhoCompiladoresParser.parameter`.
	 * @param ctx the parse tree
	 */
	enterParameter?: (ctx: ParameterContext) => void;
	/**
	 * Exit a parse tree produced by `TrabalhoCompiladoresParser.parameter`.
	 * @param ctx the parse tree
	 */
	exitParameter?: (ctx: ParameterContext) => void;

	/**
	 * Enter a parse tree produced by `TrabalhoCompiladoresParser.block`.
	 * @param ctx the parse tree
	 */
	enterBlock?: (ctx: BlockContext) => void;
	/**
	 * Exit a parse tree produced by `TrabalhoCompiladoresParser.block`.
	 * @param ctx the parse tree
	 */
	exitBlock?: (ctx: BlockContext) => void;

	/**
	 * Enter a parse tree produced by `TrabalhoCompiladoresParser.declaration`.
	 * @param ctx the parse tree
	 */
	enterDeclaration?: (ctx: DeclarationContext) => void;
	/**
	 * Exit a parse tree produced by `TrabalhoCompiladoresParser.declaration`.
	 * @param ctx the parse tree
	 */
	exitDeclaration?: (ctx: DeclarationContext) => void;

	/**
	 * Enter a parse tree produced by `TrabalhoCompiladoresParser.variableDeclaration`.
	 * @param ctx the parse tree
	 */
	enterVariableDeclaration?: (ctx: VariableDeclarationContext) => void;
	/**
	 * Exit a parse tree produced by `TrabalhoCompiladoresParser.variableDeclaration`.
	 * @param ctx the parse tree
	 */
	exitVariableDeclaration?: (ctx: VariableDeclarationContext) => void;

	/**
	 * Enter a parse tree produced by `TrabalhoCompiladoresParser.type`.
	 * @param ctx the parse tree
	 */
	enterType?: (ctx: TypeContext) => void;
	/**
	 * Exit a parse tree produced by `TrabalhoCompiladoresParser.type`.
	 * @param ctx the parse tree
	 */
	exitType?: (ctx: TypeContext) => void;

	/**
	 * Enter a parse tree produced by `TrabalhoCompiladoresParser.structOrUnionDeclaration`.
	 * @param ctx the parse tree
	 */
	enterStructOrUnionDeclaration?: (ctx: StructOrUnionDeclarationContext) => void;
	/**
	 * Exit a parse tree produced by `TrabalhoCompiladoresParser.structOrUnionDeclaration`.
	 * @param ctx the parse tree
	 */
	exitStructOrUnionDeclaration?: (ctx: StructOrUnionDeclarationContext) => void;

	/**
	 * Enter a parse tree produced by `TrabalhoCompiladoresParser.structOrUnionType`.
	 * @param ctx the parse tree
	 */
	enterStructOrUnionType?: (ctx: StructOrUnionTypeContext) => void;
	/**
	 * Exit a parse tree produced by `TrabalhoCompiladoresParser.structOrUnionType`.
	 * @param ctx the parse tree
	 */
	exitStructOrUnionType?: (ctx: StructOrUnionTypeContext) => void;

	/**
	 * Enter a parse tree produced by `TrabalhoCompiladoresParser.statement`.
	 * @param ctx the parse tree
	 */
	enterStatement?: (ctx: StatementContext) => void;
	/**
	 * Exit a parse tree produced by `TrabalhoCompiladoresParser.statement`.
	 * @param ctx the parse tree
	 */
	exitStatement?: (ctx: StatementContext) => void;

	/**
	 * Enter a parse tree produced by `TrabalhoCompiladoresParser.jumpStatement`.
	 * @param ctx the parse tree
	 */
	enterJumpStatement?: (ctx: JumpStatementContext) => void;
	/**
	 * Exit a parse tree produced by `TrabalhoCompiladoresParser.jumpStatement`.
	 * @param ctx the parse tree
	 */
	exitJumpStatement?: (ctx: JumpStatementContext) => void;

	/**
	 * Enter a parse tree produced by `TrabalhoCompiladoresParser.expressionStatement`.
	 * @param ctx the parse tree
	 */
	enterExpressionStatement?: (ctx: ExpressionStatementContext) => void;
	/**
	 * Exit a parse tree produced by `TrabalhoCompiladoresParser.expressionStatement`.
	 * @param ctx the parse tree
	 */
	exitExpressionStatement?: (ctx: ExpressionStatementContext) => void;

	/**
	 * Enter a parse tree produced by `TrabalhoCompiladoresParser.ioStatement`.
	 * @param ctx the parse tree
	 */
	enterIoStatement?: (ctx: IoStatementContext) => void;
	/**
	 * Exit a parse tree produced by `TrabalhoCompiladoresParser.ioStatement`.
	 * @param ctx the parse tree
	 */
	exitIoStatement?: (ctx: IoStatementContext) => void;

	/**
	 * Enter a parse tree produced by `TrabalhoCompiladoresParser.selectionStatement`.
	 * @param ctx the parse tree
	 */
	enterSelectionStatement?: (ctx: SelectionStatementContext) => void;
	/**
	 * Exit a parse tree produced by `TrabalhoCompiladoresParser.selectionStatement`.
	 * @param ctx the parse tree
	 */
	exitSelectionStatement?: (ctx: SelectionStatementContext) => void;

	/**
	 * Enter a parse tree produced by `TrabalhoCompiladoresParser.caseStatement`.
	 * @param ctx the parse tree
	 */
	enterCaseStatement?: (ctx: CaseStatementContext) => void;
	/**
	 * Exit a parse tree produced by `TrabalhoCompiladoresParser.caseStatement`.
	 * @param ctx the parse tree
	 */
	exitCaseStatement?: (ctx: CaseStatementContext) => void;

	/**
	 * Enter a parse tree produced by `TrabalhoCompiladoresParser.defaultStatement`.
	 * @param ctx the parse tree
	 */
	enterDefaultStatement?: (ctx: DefaultStatementContext) => void;
	/**
	 * Exit a parse tree produced by `TrabalhoCompiladoresParser.defaultStatement`.
	 * @param ctx the parse tree
	 */
	exitDefaultStatement?: (ctx: DefaultStatementContext) => void;

	/**
	 * Enter a parse tree produced by `TrabalhoCompiladoresParser.iterationStatement`.
	 * @param ctx the parse tree
	 */
	enterIterationStatement?: (ctx: IterationStatementContext) => void;
	/**
	 * Exit a parse tree produced by `TrabalhoCompiladoresParser.iterationStatement`.
	 * @param ctx the parse tree
	 */
	exitIterationStatement?: (ctx: IterationStatementContext) => void;

	/**
	 * Enter a parse tree produced by `TrabalhoCompiladoresParser.expression`.
	 * @param ctx the parse tree
	 */
	enterExpression?: (ctx: ExpressionContext) => void;
	/**
	 * Exit a parse tree produced by `TrabalhoCompiladoresParser.expression`.
	 * @param ctx the parse tree
	 */
	exitExpression?: (ctx: ExpressionContext) => void;

	/**
	 * Enter a parse tree produced by `TrabalhoCompiladoresParser.assignmentExpression`.
	 * @param ctx the parse tree
	 */
	enterAssignmentExpression?: (ctx: AssignmentExpressionContext) => void;
	/**
	 * Exit a parse tree produced by `TrabalhoCompiladoresParser.assignmentExpression`.
	 * @param ctx the parse tree
	 */
	exitAssignmentExpression?: (ctx: AssignmentExpressionContext) => void;

	/**
	 * Enter a parse tree produced by `TrabalhoCompiladoresParser.logicalOrExpression`.
	 * @param ctx the parse tree
	 */
	enterLogicalOrExpression?: (ctx: LogicalOrExpressionContext) => void;
	/**
	 * Exit a parse tree produced by `TrabalhoCompiladoresParser.logicalOrExpression`.
	 * @param ctx the parse tree
	 */
	exitLogicalOrExpression?: (ctx: LogicalOrExpressionContext) => void;

	/**
	 * Enter a parse tree produced by `TrabalhoCompiladoresParser.logicalAndExpression`.
	 * @param ctx the parse tree
	 */
	enterLogicalAndExpression?: (ctx: LogicalAndExpressionContext) => void;
	/**
	 * Exit a parse tree produced by `TrabalhoCompiladoresParser.logicalAndExpression`.
	 * @param ctx the parse tree
	 */
	exitLogicalAndExpression?: (ctx: LogicalAndExpressionContext) => void;

	/**
	 * Enter a parse tree produced by `TrabalhoCompiladoresParser.equalityExpression`.
	 * @param ctx the parse tree
	 */
	enterEqualityExpression?: (ctx: EqualityExpressionContext) => void;
	/**
	 * Exit a parse tree produced by `TrabalhoCompiladoresParser.equalityExpression`.
	 * @param ctx the parse tree
	 */
	exitEqualityExpression?: (ctx: EqualityExpressionContext) => void;

	/**
	 * Enter a parse tree produced by `TrabalhoCompiladoresParser.relationalExpression`.
	 * @param ctx the parse tree
	 */
	enterRelationalExpression?: (ctx: RelationalExpressionContext) => void;
	/**
	 * Exit a parse tree produced by `TrabalhoCompiladoresParser.relationalExpression`.
	 * @param ctx the parse tree
	 */
	exitRelationalExpression?: (ctx: RelationalExpressionContext) => void;

	/**
	 * Enter a parse tree produced by `TrabalhoCompiladoresParser.additiveExpression`.
	 * @param ctx the parse tree
	 */
	enterAdditiveExpression?: (ctx: AdditiveExpressionContext) => void;
	/**
	 * Exit a parse tree produced by `TrabalhoCompiladoresParser.additiveExpression`.
	 * @param ctx the parse tree
	 */
	exitAdditiveExpression?: (ctx: AdditiveExpressionContext) => void;

	/**
	 * Enter a parse tree produced by `TrabalhoCompiladoresParser.multiplicativeExpression`.
	 * @param ctx the parse tree
	 */
	enterMultiplicativeExpression?: (ctx: MultiplicativeExpressionContext) => void;
	/**
	 * Exit a parse tree produced by `TrabalhoCompiladoresParser.multiplicativeExpression`.
	 * @param ctx the parse tree
	 */
	exitMultiplicativeExpression?: (ctx: MultiplicativeExpressionContext) => void;

	/**
	 * Enter a parse tree produced by `TrabalhoCompiladoresParser.unaryExpression`.
	 * @param ctx the parse tree
	 */
	enterUnaryExpression?: (ctx: UnaryExpressionContext) => void;
	/**
	 * Exit a parse tree produced by `TrabalhoCompiladoresParser.unaryExpression`.
	 * @param ctx the parse tree
	 */
	exitUnaryExpression?: (ctx: UnaryExpressionContext) => void;

	/**
	 * Enter a parse tree produced by `TrabalhoCompiladoresParser.postfixExpression`.
	 * @param ctx the parse tree
	 */
	enterPostfixExpression?: (ctx: PostfixExpressionContext) => void;
	/**
	 * Exit a parse tree produced by `TrabalhoCompiladoresParser.postfixExpression`.
	 * @param ctx the parse tree
	 */
	exitPostfixExpression?: (ctx: PostfixExpressionContext) => void;

	/**
	 * Enter a parse tree produced by `TrabalhoCompiladoresParser.primaryExpression`.
	 * @param ctx the parse tree
	 */
	enterPrimaryExpression?: (ctx: PrimaryExpressionContext) => void;
	/**
	 * Exit a parse tree produced by `TrabalhoCompiladoresParser.primaryExpression`.
	 * @param ctx the parse tree
	 */
	exitPrimaryExpression?: (ctx: PrimaryExpressionContext) => void;

	/**
	 * Enter a parse tree produced by `TrabalhoCompiladoresParser.expressionList`.
	 * @param ctx the parse tree
	 */
	enterExpressionList?: (ctx: ExpressionListContext) => void;
	/**
	 * Exit a parse tree produced by `TrabalhoCompiladoresParser.expressionList`.
	 * @param ctx the parse tree
	 */
	exitExpressionList?: (ctx: ExpressionListContext) => void;

	/**
	 * Enter a parse tree produced by `TrabalhoCompiladoresParser.constantExpression`.
	 * @param ctx the parse tree
	 */
	enterConstantExpression?: (ctx: ConstantExpressionContext) => void;
	/**
	 * Exit a parse tree produced by `TrabalhoCompiladoresParser.constantExpression`.
	 * @param ctx the parse tree
	 */
	exitConstantExpression?: (ctx: ConstantExpressionContext) => void;

	/**
	 * Enter a parse tree produced by `TrabalhoCompiladoresParser.constant`.
	 * @param ctx the parse tree
	 */
	enterConstant?: (ctx: ConstantContext) => void;
	/**
	 * Exit a parse tree produced by `TrabalhoCompiladoresParser.constant`.
	 * @param ctx the parse tree
	 */
	exitConstant?: (ctx: ConstantContext) => void;
}

