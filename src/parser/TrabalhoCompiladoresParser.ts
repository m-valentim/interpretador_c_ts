// Generated from grammar/TrabalhoCompiladores.g4 by ANTLR 4.9.0-SNAPSHOT


import { ATN } from "antlr4ts/atn/ATN";
import { ATNDeserializer } from "antlr4ts/atn/ATNDeserializer";
import { FailedPredicateException } from "antlr4ts/FailedPredicateException";
import { NotNull } from "antlr4ts/Decorators";
import { NoViableAltException } from "antlr4ts/NoViableAltException";
import { Override } from "antlr4ts/Decorators";
import { Parser } from "antlr4ts/Parser";
import { ParserRuleContext } from "antlr4ts/ParserRuleContext";
import { ParserATNSimulator } from "antlr4ts/atn/ParserATNSimulator";
import { ParseTreeListener } from "antlr4ts/tree/ParseTreeListener";
import { ParseTreeVisitor } from "antlr4ts/tree/ParseTreeVisitor";
import { RecognitionException } from "antlr4ts/RecognitionException";
import { RuleContext } from "antlr4ts/RuleContext";
//import { RuleVersion } from "antlr4ts/RuleVersion";
import { TerminalNode } from "antlr4ts/tree/TerminalNode";
import { Token } from "antlr4ts/Token";
import { TokenStream } from "antlr4ts/TokenStream";
import { Vocabulary } from "antlr4ts/Vocabulary";
import { VocabularyImpl } from "antlr4ts/VocabularyImpl";

import * as Utils from "antlr4ts/misc/Utils";

import { TrabalhoCompiladoresListener } from "./TrabalhoCompiladoresListener";
import { TrabalhoCompiladoresVisitor } from "./TrabalhoCompiladoresVisitor";


export class TrabalhoCompiladoresParser extends Parser {
	public static readonly INT = 1;
	public static readonly FLOAT = 2;
	public static readonly CHAR = 3;
	public static readonly STRING = 4;
	public static readonly VOID = 5;
	public static readonly IF = 6;
	public static readonly ELSE = 7;
	public static readonly SWITCH = 8;
	public static readonly CASE = 9;
	public static readonly DEFAULT = 10;
	public static readonly FOR = 11;
	public static readonly WHILE = 12;
	public static readonly DO = 13;
	public static readonly RETURN = 14;
	public static readonly PRINTF = 15;
	public static readonly SCANF = 16;
	public static readonly GETS = 17;
	public static readonly PUTS = 18;
	public static readonly STRUCT = 19;
	public static readonly UNION = 20;
	public static readonly INCLUDE = 21;
	public static readonly DEFINE = 22;
	public static readonly ASSIGN = 23;
	public static readonly EQUAL = 24;
	public static readonly NOT_EQUAL = 25;
	public static readonly LESS = 26;
	public static readonly GREATER = 27;
	public static readonly LESS_EQUAL = 28;
	public static readonly GREATER_EQUAL = 29;
	public static readonly ADD = 30;
	public static readonly SUB = 31;
	public static readonly MUL = 32;
	public static readonly DIV = 33;
	public static readonly MOD = 34;
	public static readonly LOGICAL_AND = 35;
	public static readonly LOGICAL_OR = 36;
	public static readonly LOGICAL_NOT = 37;
	public static readonly DOT = 38;
	public static readonly LPAREN = 39;
	public static readonly RPAREN = 40;
	public static readonly LBRACE = 41;
	public static readonly RBRACE = 42;
	public static readonly LBRACK = 43;
	public static readonly RBRACK = 44;
	public static readonly SEMICOLON = 45;
	public static readonly COMMA = 46;
	public static readonly COLON = 47;
	public static readonly ID = 48;
	public static readonly INT_CONSTANT = 49;
	public static readonly FLOAT_CONSTANT = 50;
	public static readonly CHAR_LITERAL = 51;
	public static readonly STRING_LITERAL = 52;
	public static readonly LINE_COMMENT = 53;
	public static readonly COMMENT = 54;
	public static readonly WS = 55;
	public static readonly RULE_program = 0;
	public static readonly RULE_toplevelDeclaration = 1;
	public static readonly RULE_directive = 2;
	public static readonly RULE_functionDefinition = 3;
	public static readonly RULE_parameterList = 4;
	public static readonly RULE_parameter = 5;
	public static readonly RULE_block = 6;
	public static readonly RULE_declaration = 7;
	public static readonly RULE_variableDeclaration = 8;
	public static readonly RULE_type = 9;
	public static readonly RULE_structOrUnionDeclaration = 10;
	public static readonly RULE_structOrUnionType = 11;
	public static readonly RULE_statement = 12;
	public static readonly RULE_jumpStatement = 13;
	public static readonly RULE_expressionStatement = 14;
	public static readonly RULE_ioStatement = 15;
	public static readonly RULE_selectionStatement = 16;
	public static readonly RULE_caseStatement = 17;
	public static readonly RULE_defaultStatement = 18;
	public static readonly RULE_iterationStatement = 19;
	public static readonly RULE_expression = 20;
	public static readonly RULE_assignmentExpression = 21;
	public static readonly RULE_logicalOrExpression = 22;
	public static readonly RULE_logicalAndExpression = 23;
	public static readonly RULE_equalityExpression = 24;
	public static readonly RULE_relationalExpression = 25;
	public static readonly RULE_additiveExpression = 26;
	public static readonly RULE_multiplicativeExpression = 27;
	public static readonly RULE_unaryExpression = 28;
	public static readonly RULE_postfixExpression = 29;
	public static readonly RULE_primaryExpression = 30;
	public static readonly RULE_expressionList = 31;
	public static readonly RULE_constantExpression = 32;
	public static readonly RULE_constant = 33;
	// tslint:disable:no-trailing-whitespace
	public static readonly ruleNames: string[] = [
		"program", "toplevelDeclaration", "directive", "functionDefinition", "parameterList", 
		"parameter", "block", "declaration", "variableDeclaration", "type", "structOrUnionDeclaration", 
		"structOrUnionType", "statement", "jumpStatement", "expressionStatement", 
		"ioStatement", "selectionStatement", "caseStatement", "defaultStatement", 
		"iterationStatement", "expression", "assignmentExpression", "logicalOrExpression", 
		"logicalAndExpression", "equalityExpression", "relationalExpression", 
		"additiveExpression", "multiplicativeExpression", "unaryExpression", "postfixExpression", 
		"primaryExpression", "expressionList", "constantExpression", "constant",
	];

	private static readonly _LITERAL_NAMES: Array<string | undefined> = [
		undefined, "'int'", "'float'", "'char'", "'string'", "'void'", "'if'", 
		"'else'", "'switch'", "'case'", "'default'", "'for'", "'while'", "'do'", 
		"'return'", "'printf'", "'scanf'", "'gets'", "'puts'", "'struct'", "'union'", 
		"'#include'", "'#define'", "'='", "'=='", "'!='", "'<'", "'>'", "'<='", 
		"'>='", "'+'", "'-'", "'*'", "'/'", "'%'", "'&&'", "'||'", "'!'", "'.'", 
		"'('", "')'", "'{'", "'}'", "'['", "']'", "';'", "','", "':'",
	];
	private static readonly _SYMBOLIC_NAMES: Array<string | undefined> = [
		undefined, "INT", "FLOAT", "CHAR", "STRING", "VOID", "IF", "ELSE", "SWITCH", 
		"CASE", "DEFAULT", "FOR", "WHILE", "DO", "RETURN", "PRINTF", "SCANF", 
		"GETS", "PUTS", "STRUCT", "UNION", "INCLUDE", "DEFINE", "ASSIGN", "EQUAL", 
		"NOT_EQUAL", "LESS", "GREATER", "LESS_EQUAL", "GREATER_EQUAL", "ADD", 
		"SUB", "MUL", "DIV", "MOD", "LOGICAL_AND", "LOGICAL_OR", "LOGICAL_NOT", 
		"DOT", "LPAREN", "RPAREN", "LBRACE", "RBRACE", "LBRACK", "RBRACK", "SEMICOLON", 
		"COMMA", "COLON", "ID", "INT_CONSTANT", "FLOAT_CONSTANT", "CHAR_LITERAL", 
		"STRING_LITERAL", "LINE_COMMENT", "COMMENT", "WS",
	];
	public static readonly VOCABULARY: Vocabulary = new VocabularyImpl(TrabalhoCompiladoresParser._LITERAL_NAMES, TrabalhoCompiladoresParser._SYMBOLIC_NAMES, []);

	// @Override
	// @NotNull
	public get vocabulary(): Vocabulary {
		return TrabalhoCompiladoresParser.VOCABULARY;
	}
	// tslint:enable:no-trailing-whitespace

	// @Override
	public get grammarFileName(): string { return "TrabalhoCompiladores.g4"; }

	// @Override
	public get ruleNames(): string[] { return TrabalhoCompiladoresParser.ruleNames; }

	// @Override
	public get serializedATN(): string { return TrabalhoCompiladoresParser._serializedATN; }

	protected createFailedPredicateException(predicate?: string, message?: string): FailedPredicateException {
		return new FailedPredicateException(this, predicate, message);
	}

	constructor(input: TokenStream) {
		super(input);
		this._interp = new ParserATNSimulator(TrabalhoCompiladoresParser._ATN, this);
	}
	// @RuleVersion(0)
	public program(): ProgramContext {
		let _localctx: ProgramContext = new ProgramContext(this._ctx, this.state);
		this.enterRule(_localctx, 0, TrabalhoCompiladoresParser.RULE_program);
		let _la: number;
		try {
			this.enterOuterAlt(_localctx, 1);
			{
			this.state = 69;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			do {
				{
				{
				this.state = 68;
				this.toplevelDeclaration();
				}
				}
				this.state = 71;
				this._errHandler.sync(this);
				_la = this._input.LA(1);
			} while ((((_la) & ~0x1F) === 0 && ((1 << _la) & ((1 << TrabalhoCompiladoresParser.INT) | (1 << TrabalhoCompiladoresParser.FLOAT) | (1 << TrabalhoCompiladoresParser.CHAR) | (1 << TrabalhoCompiladoresParser.STRING) | (1 << TrabalhoCompiladoresParser.VOID) | (1 << TrabalhoCompiladoresParser.STRUCT) | (1 << TrabalhoCompiladoresParser.UNION) | (1 << TrabalhoCompiladoresParser.INCLUDE) | (1 << TrabalhoCompiladoresParser.DEFINE))) !== 0));
			this.state = 73;
			this.match(TrabalhoCompiladoresParser.EOF);
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public toplevelDeclaration(): ToplevelDeclarationContext {
		let _localctx: ToplevelDeclarationContext = new ToplevelDeclarationContext(this._ctx, this.state);
		this.enterRule(_localctx, 2, TrabalhoCompiladoresParser.RULE_toplevelDeclaration);
		try {
			this.state = 78;
			this._errHandler.sync(this);
			switch ( this.interpreter.adaptivePredict(this._input, 1, this._ctx) ) {
			case 1:
				this.enterOuterAlt(_localctx, 1);
				{
				this.state = 75;
				this.directive();
				}
				break;

			case 2:
				this.enterOuterAlt(_localctx, 2);
				{
				this.state = 76;
				this.functionDefinition();
				}
				break;

			case 3:
				this.enterOuterAlt(_localctx, 3);
				{
				this.state = 77;
				this.declaration();
				}
				break;
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public directive(): DirectiveContext {
		let _localctx: DirectiveContext = new DirectiveContext(this._ctx, this.state);
		this.enterRule(_localctx, 4, TrabalhoCompiladoresParser.RULE_directive);
		try {
			this.state = 85;
			this._errHandler.sync(this);
			switch (this._input.LA(1)) {
			case TrabalhoCompiladoresParser.INCLUDE:
				this.enterOuterAlt(_localctx, 1);
				{
				{
				this.state = 80;
				this.match(TrabalhoCompiladoresParser.INCLUDE);
				this.state = 81;
				this.match(TrabalhoCompiladoresParser.STRING_LITERAL);
				}
				}
				break;
			case TrabalhoCompiladoresParser.DEFINE:
				this.enterOuterAlt(_localctx, 2);
				{
				{
				this.state = 82;
				this.match(TrabalhoCompiladoresParser.DEFINE);
				this.state = 83;
				this.match(TrabalhoCompiladoresParser.ID);
				this.state = 84;
				this.expression();
				}
				}
				break;
			default:
				throw new NoViableAltException(this);
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public functionDefinition(): FunctionDefinitionContext {
		let _localctx: FunctionDefinitionContext = new FunctionDefinitionContext(this._ctx, this.state);
		this.enterRule(_localctx, 6, TrabalhoCompiladoresParser.RULE_functionDefinition);
		let _la: number;
		try {
			this.enterOuterAlt(_localctx, 1);
			{
			this.state = 89;
			this._errHandler.sync(this);
			switch (this._input.LA(1)) {
			case TrabalhoCompiladoresParser.INT:
			case TrabalhoCompiladoresParser.FLOAT:
			case TrabalhoCompiladoresParser.CHAR:
			case TrabalhoCompiladoresParser.STRING:
			case TrabalhoCompiladoresParser.STRUCT:
			case TrabalhoCompiladoresParser.UNION:
				{
				this.state = 87;
				this.type();
				}
				break;
			case TrabalhoCompiladoresParser.VOID:
				{
				this.state = 88;
				this.match(TrabalhoCompiladoresParser.VOID);
				}
				break;
			default:
				throw new NoViableAltException(this);
			}
			this.state = 91;
			this.match(TrabalhoCompiladoresParser.ID);
			this.state = 92;
			this.match(TrabalhoCompiladoresParser.LPAREN);
			this.state = 94;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			if ((((_la) & ~0x1F) === 0 && ((1 << _la) & ((1 << TrabalhoCompiladoresParser.INT) | (1 << TrabalhoCompiladoresParser.FLOAT) | (1 << TrabalhoCompiladoresParser.CHAR) | (1 << TrabalhoCompiladoresParser.STRING) | (1 << TrabalhoCompiladoresParser.STRUCT) | (1 << TrabalhoCompiladoresParser.UNION))) !== 0)) {
				{
				this.state = 93;
				this.parameterList();
				}
			}

			this.state = 96;
			this.match(TrabalhoCompiladoresParser.RPAREN);
			this.state = 97;
			this.block();
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public parameterList(): ParameterListContext {
		let _localctx: ParameterListContext = new ParameterListContext(this._ctx, this.state);
		this.enterRule(_localctx, 8, TrabalhoCompiladoresParser.RULE_parameterList);
		let _la: number;
		try {
			this.enterOuterAlt(_localctx, 1);
			{
			this.state = 99;
			this.parameter();
			this.state = 104;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			while (_la === TrabalhoCompiladoresParser.COMMA) {
				{
				{
				this.state = 100;
				this.match(TrabalhoCompiladoresParser.COMMA);
				this.state = 101;
				this.parameter();
				}
				}
				this.state = 106;
				this._errHandler.sync(this);
				_la = this._input.LA(1);
			}
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public parameter(): ParameterContext {
		let _localctx: ParameterContext = new ParameterContext(this._ctx, this.state);
		this.enterRule(_localctx, 10, TrabalhoCompiladoresParser.RULE_parameter);
		let _la: number;
		try {
			this.enterOuterAlt(_localctx, 1);
			{
			this.state = 107;
			this.type();
			this.state = 108;
			this.match(TrabalhoCompiladoresParser.ID);
			this.state = 116;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			while (_la === TrabalhoCompiladoresParser.LBRACK) {
				{
				{
				this.state = 109;
				this.match(TrabalhoCompiladoresParser.LBRACK);
				this.state = 111;
				this._errHandler.sync(this);
				_la = this._input.LA(1);
				if (((((_la - 30)) & ~0x1F) === 0 && ((1 << (_la - 30)) & ((1 << (TrabalhoCompiladoresParser.ADD - 30)) | (1 << (TrabalhoCompiladoresParser.SUB - 30)) | (1 << (TrabalhoCompiladoresParser.LOGICAL_NOT - 30)) | (1 << (TrabalhoCompiladoresParser.LPAREN - 30)) | (1 << (TrabalhoCompiladoresParser.ID - 30)) | (1 << (TrabalhoCompiladoresParser.INT_CONSTANT - 30)) | (1 << (TrabalhoCompiladoresParser.FLOAT_CONSTANT - 30)) | (1 << (TrabalhoCompiladoresParser.CHAR_LITERAL - 30)) | (1 << (TrabalhoCompiladoresParser.STRING_LITERAL - 30)))) !== 0)) {
					{
					this.state = 110;
					this.expression();
					}
				}

				this.state = 113;
				this.match(TrabalhoCompiladoresParser.RBRACK);
				}
				}
				this.state = 118;
				this._errHandler.sync(this);
				_la = this._input.LA(1);
			}
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public block(): BlockContext {
		let _localctx: BlockContext = new BlockContext(this._ctx, this.state);
		this.enterRule(_localctx, 12, TrabalhoCompiladoresParser.RULE_block);
		let _la: number;
		try {
			this.enterOuterAlt(_localctx, 1);
			{
			this.state = 119;
			this.match(TrabalhoCompiladoresParser.LBRACE);
			this.state = 123;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			while ((((_la) & ~0x1F) === 0 && ((1 << _la) & ((1 << TrabalhoCompiladoresParser.INT) | (1 << TrabalhoCompiladoresParser.FLOAT) | (1 << TrabalhoCompiladoresParser.CHAR) | (1 << TrabalhoCompiladoresParser.STRING) | (1 << TrabalhoCompiladoresParser.IF) | (1 << TrabalhoCompiladoresParser.SWITCH) | (1 << TrabalhoCompiladoresParser.FOR) | (1 << TrabalhoCompiladoresParser.WHILE) | (1 << TrabalhoCompiladoresParser.DO) | (1 << TrabalhoCompiladoresParser.RETURN) | (1 << TrabalhoCompiladoresParser.PRINTF) | (1 << TrabalhoCompiladoresParser.SCANF) | (1 << TrabalhoCompiladoresParser.GETS) | (1 << TrabalhoCompiladoresParser.PUTS) | (1 << TrabalhoCompiladoresParser.STRUCT) | (1 << TrabalhoCompiladoresParser.UNION) | (1 << TrabalhoCompiladoresParser.ADD) | (1 << TrabalhoCompiladoresParser.SUB))) !== 0) || ((((_la - 37)) & ~0x1F) === 0 && ((1 << (_la - 37)) & ((1 << (TrabalhoCompiladoresParser.LOGICAL_NOT - 37)) | (1 << (TrabalhoCompiladoresParser.LPAREN - 37)) | (1 << (TrabalhoCompiladoresParser.LBRACE - 37)) | (1 << (TrabalhoCompiladoresParser.SEMICOLON - 37)) | (1 << (TrabalhoCompiladoresParser.ID - 37)) | (1 << (TrabalhoCompiladoresParser.INT_CONSTANT - 37)) | (1 << (TrabalhoCompiladoresParser.FLOAT_CONSTANT - 37)) | (1 << (TrabalhoCompiladoresParser.CHAR_LITERAL - 37)) | (1 << (TrabalhoCompiladoresParser.STRING_LITERAL - 37)))) !== 0)) {
				{
				{
				this.state = 120;
				this.statement();
				}
				}
				this.state = 125;
				this._errHandler.sync(this);
				_la = this._input.LA(1);
			}
			this.state = 126;
			this.match(TrabalhoCompiladoresParser.RBRACE);
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public declaration(): DeclarationContext {
		let _localctx: DeclarationContext = new DeclarationContext(this._ctx, this.state);
		this.enterRule(_localctx, 14, TrabalhoCompiladoresParser.RULE_declaration);
		try {
			this.enterOuterAlt(_localctx, 1);
			{
			this.state = 130;
			this._errHandler.sync(this);
			switch ( this.interpreter.adaptivePredict(this._input, 9, this._ctx) ) {
			case 1:
				{
				this.state = 128;
				this.variableDeclaration();
				}
				break;

			case 2:
				{
				this.state = 129;
				this.structOrUnionDeclaration();
				}
				break;
			}
			this.state = 132;
			this.match(TrabalhoCompiladoresParser.SEMICOLON);
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public variableDeclaration(): VariableDeclarationContext {
		let _localctx: VariableDeclarationContext = new VariableDeclarationContext(this._ctx, this.state);
		this.enterRule(_localctx, 16, TrabalhoCompiladoresParser.RULE_variableDeclaration);
		let _la: number;
		try {
			this.enterOuterAlt(_localctx, 1);
			{
			this.state = 134;
			this.type();
			this.state = 135;
			this.match(TrabalhoCompiladoresParser.ID);
			this.state = 143;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			while (_la === TrabalhoCompiladoresParser.LBRACK) {
				{
				{
				this.state = 136;
				this.match(TrabalhoCompiladoresParser.LBRACK);
				this.state = 138;
				this._errHandler.sync(this);
				_la = this._input.LA(1);
				if (((((_la - 30)) & ~0x1F) === 0 && ((1 << (_la - 30)) & ((1 << (TrabalhoCompiladoresParser.ADD - 30)) | (1 << (TrabalhoCompiladoresParser.SUB - 30)) | (1 << (TrabalhoCompiladoresParser.LOGICAL_NOT - 30)) | (1 << (TrabalhoCompiladoresParser.LPAREN - 30)) | (1 << (TrabalhoCompiladoresParser.ID - 30)) | (1 << (TrabalhoCompiladoresParser.INT_CONSTANT - 30)) | (1 << (TrabalhoCompiladoresParser.FLOAT_CONSTANT - 30)) | (1 << (TrabalhoCompiladoresParser.CHAR_LITERAL - 30)) | (1 << (TrabalhoCompiladoresParser.STRING_LITERAL - 30)))) !== 0)) {
					{
					this.state = 137;
					this.expression();
					}
				}

				this.state = 140;
				this.match(TrabalhoCompiladoresParser.RBRACK);
				}
				}
				this.state = 145;
				this._errHandler.sync(this);
				_la = this._input.LA(1);
			}
			this.state = 148;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			if (_la === TrabalhoCompiladoresParser.ASSIGN) {
				{
				this.state = 146;
				this.match(TrabalhoCompiladoresParser.ASSIGN);
				this.state = 147;
				this.expression();
				}
			}

			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public type(): TypeContext {
		let _localctx: TypeContext = new TypeContext(this._ctx, this.state);
		this.enterRule(_localctx, 18, TrabalhoCompiladoresParser.RULE_type);
		try {
			this.state = 155;
			this._errHandler.sync(this);
			switch (this._input.LA(1)) {
			case TrabalhoCompiladoresParser.INT:
				this.enterOuterAlt(_localctx, 1);
				{
				this.state = 150;
				this.match(TrabalhoCompiladoresParser.INT);
				}
				break;
			case TrabalhoCompiladoresParser.FLOAT:
				this.enterOuterAlt(_localctx, 2);
				{
				this.state = 151;
				this.match(TrabalhoCompiladoresParser.FLOAT);
				}
				break;
			case TrabalhoCompiladoresParser.CHAR:
				this.enterOuterAlt(_localctx, 3);
				{
				this.state = 152;
				this.match(TrabalhoCompiladoresParser.CHAR);
				}
				break;
			case TrabalhoCompiladoresParser.STRING:
				this.enterOuterAlt(_localctx, 4);
				{
				this.state = 153;
				this.match(TrabalhoCompiladoresParser.STRING);
				}
				break;
			case TrabalhoCompiladoresParser.STRUCT:
			case TrabalhoCompiladoresParser.UNION:
				this.enterOuterAlt(_localctx, 5);
				{
				this.state = 154;
				this.structOrUnionType();
				}
				break;
			default:
				throw new NoViableAltException(this);
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public structOrUnionDeclaration(): StructOrUnionDeclarationContext {
		let _localctx: StructOrUnionDeclarationContext = new StructOrUnionDeclarationContext(this._ctx, this.state);
		this.enterRule(_localctx, 20, TrabalhoCompiladoresParser.RULE_structOrUnionDeclaration);
		let _la: number;
		try {
			this.enterOuterAlt(_localctx, 1);
			{
			this.state = 157;
			_la = this._input.LA(1);
			if (!(_la === TrabalhoCompiladoresParser.STRUCT || _la === TrabalhoCompiladoresParser.UNION)) {
			this._errHandler.recoverInline(this);
			} else {
				if (this._input.LA(1) === Token.EOF) {
					this.matchedEOF = true;
				}

				this._errHandler.reportMatch(this);
				this.consume();
			}
			this.state = 159;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			if (_la === TrabalhoCompiladoresParser.ID) {
				{
				this.state = 158;
				this.match(TrabalhoCompiladoresParser.ID);
				}
			}

			this.state = 161;
			this.match(TrabalhoCompiladoresParser.LBRACE);
			this.state = 165;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			do {
				{
				{
				this.state = 162;
				this.variableDeclaration();
				this.state = 163;
				this.match(TrabalhoCompiladoresParser.SEMICOLON);
				}
				}
				this.state = 167;
				this._errHandler.sync(this);
				_la = this._input.LA(1);
			} while ((((_la) & ~0x1F) === 0 && ((1 << _la) & ((1 << TrabalhoCompiladoresParser.INT) | (1 << TrabalhoCompiladoresParser.FLOAT) | (1 << TrabalhoCompiladoresParser.CHAR) | (1 << TrabalhoCompiladoresParser.STRING) | (1 << TrabalhoCompiladoresParser.STRUCT) | (1 << TrabalhoCompiladoresParser.UNION))) !== 0));
			this.state = 169;
			this.match(TrabalhoCompiladoresParser.RBRACE);
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public structOrUnionType(): StructOrUnionTypeContext {
		let _localctx: StructOrUnionTypeContext = new StructOrUnionTypeContext(this._ctx, this.state);
		this.enterRule(_localctx, 22, TrabalhoCompiladoresParser.RULE_structOrUnionType);
		let _la: number;
		try {
			this.enterOuterAlt(_localctx, 1);
			{
			this.state = 171;
			_la = this._input.LA(1);
			if (!(_la === TrabalhoCompiladoresParser.STRUCT || _la === TrabalhoCompiladoresParser.UNION)) {
			this._errHandler.recoverInline(this);
			} else {
				if (this._input.LA(1) === Token.EOF) {
					this.matchedEOF = true;
				}

				this._errHandler.reportMatch(this);
				this.consume();
			}
			this.state = 172;
			this.match(TrabalhoCompiladoresParser.ID);
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public statement(): StatementContext {
		let _localctx: StatementContext = new StatementContext(this._ctx, this.state);
		this.enterRule(_localctx, 24, TrabalhoCompiladoresParser.RULE_statement);
		try {
			this.state = 181;
			this._errHandler.sync(this);
			switch (this._input.LA(1)) {
			case TrabalhoCompiladoresParser.LBRACE:
				this.enterOuterAlt(_localctx, 1);
				{
				this.state = 174;
				this.block();
				}
				break;
			case TrabalhoCompiladoresParser.INT:
			case TrabalhoCompiladoresParser.FLOAT:
			case TrabalhoCompiladoresParser.CHAR:
			case TrabalhoCompiladoresParser.STRING:
			case TrabalhoCompiladoresParser.STRUCT:
			case TrabalhoCompiladoresParser.UNION:
				this.enterOuterAlt(_localctx, 2);
				{
				this.state = 175;
				this.declaration();
				}
				break;
			case TrabalhoCompiladoresParser.ADD:
			case TrabalhoCompiladoresParser.SUB:
			case TrabalhoCompiladoresParser.LOGICAL_NOT:
			case TrabalhoCompiladoresParser.LPAREN:
			case TrabalhoCompiladoresParser.SEMICOLON:
			case TrabalhoCompiladoresParser.ID:
			case TrabalhoCompiladoresParser.INT_CONSTANT:
			case TrabalhoCompiladoresParser.FLOAT_CONSTANT:
			case TrabalhoCompiladoresParser.CHAR_LITERAL:
			case TrabalhoCompiladoresParser.STRING_LITERAL:
				this.enterOuterAlt(_localctx, 3);
				{
				this.state = 176;
				this.expressionStatement();
				}
				break;
			case TrabalhoCompiladoresParser.IF:
			case TrabalhoCompiladoresParser.SWITCH:
				this.enterOuterAlt(_localctx, 4);
				{
				this.state = 177;
				this.selectionStatement();
				}
				break;
			case TrabalhoCompiladoresParser.FOR:
			case TrabalhoCompiladoresParser.WHILE:
			case TrabalhoCompiladoresParser.DO:
				this.enterOuterAlt(_localctx, 5);
				{
				this.state = 178;
				this.iterationStatement();
				}
				break;
			case TrabalhoCompiladoresParser.PRINTF:
			case TrabalhoCompiladoresParser.SCANF:
			case TrabalhoCompiladoresParser.GETS:
			case TrabalhoCompiladoresParser.PUTS:
				this.enterOuterAlt(_localctx, 6);
				{
				this.state = 179;
				this.ioStatement();
				}
				break;
			case TrabalhoCompiladoresParser.RETURN:
				this.enterOuterAlt(_localctx, 7);
				{
				this.state = 180;
				this.jumpStatement();
				}
				break;
			default:
				throw new NoViableAltException(this);
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public jumpStatement(): JumpStatementContext {
		let _localctx: JumpStatementContext = new JumpStatementContext(this._ctx, this.state);
		this.enterRule(_localctx, 26, TrabalhoCompiladoresParser.RULE_jumpStatement);
		let _la: number;
		try {
			this.enterOuterAlt(_localctx, 1);
			{
			this.state = 183;
			this.match(TrabalhoCompiladoresParser.RETURN);
			this.state = 185;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			if (((((_la - 30)) & ~0x1F) === 0 && ((1 << (_la - 30)) & ((1 << (TrabalhoCompiladoresParser.ADD - 30)) | (1 << (TrabalhoCompiladoresParser.SUB - 30)) | (1 << (TrabalhoCompiladoresParser.LOGICAL_NOT - 30)) | (1 << (TrabalhoCompiladoresParser.LPAREN - 30)) | (1 << (TrabalhoCompiladoresParser.ID - 30)) | (1 << (TrabalhoCompiladoresParser.INT_CONSTANT - 30)) | (1 << (TrabalhoCompiladoresParser.FLOAT_CONSTANT - 30)) | (1 << (TrabalhoCompiladoresParser.CHAR_LITERAL - 30)) | (1 << (TrabalhoCompiladoresParser.STRING_LITERAL - 30)))) !== 0)) {
				{
				this.state = 184;
				this.expression();
				}
			}

			this.state = 187;
			this.match(TrabalhoCompiladoresParser.SEMICOLON);
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public expressionStatement(): ExpressionStatementContext {
		let _localctx: ExpressionStatementContext = new ExpressionStatementContext(this._ctx, this.state);
		this.enterRule(_localctx, 28, TrabalhoCompiladoresParser.RULE_expressionStatement);
		let _la: number;
		try {
			this.enterOuterAlt(_localctx, 1);
			{
			this.state = 190;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			if (((((_la - 30)) & ~0x1F) === 0 && ((1 << (_la - 30)) & ((1 << (TrabalhoCompiladoresParser.ADD - 30)) | (1 << (TrabalhoCompiladoresParser.SUB - 30)) | (1 << (TrabalhoCompiladoresParser.LOGICAL_NOT - 30)) | (1 << (TrabalhoCompiladoresParser.LPAREN - 30)) | (1 << (TrabalhoCompiladoresParser.ID - 30)) | (1 << (TrabalhoCompiladoresParser.INT_CONSTANT - 30)) | (1 << (TrabalhoCompiladoresParser.FLOAT_CONSTANT - 30)) | (1 << (TrabalhoCompiladoresParser.CHAR_LITERAL - 30)) | (1 << (TrabalhoCompiladoresParser.STRING_LITERAL - 30)))) !== 0)) {
				{
				this.state = 189;
				this.expression();
				}
			}

			this.state = 192;
			this.match(TrabalhoCompiladoresParser.SEMICOLON);
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public ioStatement(): IoStatementContext {
		let _localctx: IoStatementContext = new IoStatementContext(this._ctx, this.state);
		this.enterRule(_localctx, 30, TrabalhoCompiladoresParser.RULE_ioStatement);
		let _la: number;
		try {
			this.enterOuterAlt(_localctx, 1);
			{
			this.state = 194;
			_la = this._input.LA(1);
			if (!((((_la) & ~0x1F) === 0 && ((1 << _la) & ((1 << TrabalhoCompiladoresParser.PRINTF) | (1 << TrabalhoCompiladoresParser.SCANF) | (1 << TrabalhoCompiladoresParser.GETS) | (1 << TrabalhoCompiladoresParser.PUTS))) !== 0))) {
			this._errHandler.recoverInline(this);
			} else {
				if (this._input.LA(1) === Token.EOF) {
					this.matchedEOF = true;
				}

				this._errHandler.reportMatch(this);
				this.consume();
			}
			this.state = 195;
			this.match(TrabalhoCompiladoresParser.LPAREN);
			this.state = 197;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			if (((((_la - 30)) & ~0x1F) === 0 && ((1 << (_la - 30)) & ((1 << (TrabalhoCompiladoresParser.ADD - 30)) | (1 << (TrabalhoCompiladoresParser.SUB - 30)) | (1 << (TrabalhoCompiladoresParser.LOGICAL_NOT - 30)) | (1 << (TrabalhoCompiladoresParser.LPAREN - 30)) | (1 << (TrabalhoCompiladoresParser.ID - 30)) | (1 << (TrabalhoCompiladoresParser.INT_CONSTANT - 30)) | (1 << (TrabalhoCompiladoresParser.FLOAT_CONSTANT - 30)) | (1 << (TrabalhoCompiladoresParser.CHAR_LITERAL - 30)) | (1 << (TrabalhoCompiladoresParser.STRING_LITERAL - 30)))) !== 0)) {
				{
				this.state = 196;
				this.expressionList();
				}
			}

			this.state = 199;
			this.match(TrabalhoCompiladoresParser.RPAREN);
			this.state = 200;
			this.match(TrabalhoCompiladoresParser.SEMICOLON);
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public selectionStatement(): SelectionStatementContext {
		let _localctx: SelectionStatementContext = new SelectionStatementContext(this._ctx, this.state);
		this.enterRule(_localctx, 32, TrabalhoCompiladoresParser.RULE_selectionStatement);
		let _la: number;
		try {
			this.state = 227;
			this._errHandler.sync(this);
			switch (this._input.LA(1)) {
			case TrabalhoCompiladoresParser.IF:
				this.enterOuterAlt(_localctx, 1);
				{
				this.state = 202;
				this.match(TrabalhoCompiladoresParser.IF);
				this.state = 203;
				this.match(TrabalhoCompiladoresParser.LPAREN);
				this.state = 204;
				this.expression();
				this.state = 205;
				this.match(TrabalhoCompiladoresParser.RPAREN);
				this.state = 206;
				this.statement();
				this.state = 209;
				this._errHandler.sync(this);
				switch ( this.interpreter.adaptivePredict(this._input, 20, this._ctx) ) {
				case 1:
					{
					this.state = 207;
					this.match(TrabalhoCompiladoresParser.ELSE);
					this.state = 208;
					this.statement();
					}
					break;
				}
				}
				break;
			case TrabalhoCompiladoresParser.SWITCH:
				this.enterOuterAlt(_localctx, 2);
				{
				this.state = 211;
				this.match(TrabalhoCompiladoresParser.SWITCH);
				this.state = 212;
				this.match(TrabalhoCompiladoresParser.LPAREN);
				this.state = 213;
				this.expression();
				this.state = 214;
				this.match(TrabalhoCompiladoresParser.RPAREN);
				this.state = 215;
				this.match(TrabalhoCompiladoresParser.LBRACE);
				this.state = 219;
				this._errHandler.sync(this);
				_la = this._input.LA(1);
				while (_la === TrabalhoCompiladoresParser.CASE) {
					{
					{
					this.state = 216;
					this.caseStatement();
					}
					}
					this.state = 221;
					this._errHandler.sync(this);
					_la = this._input.LA(1);
				}
				this.state = 223;
				this._errHandler.sync(this);
				_la = this._input.LA(1);
				if (_la === TrabalhoCompiladoresParser.DEFAULT) {
					{
					this.state = 222;
					this.defaultStatement();
					}
				}

				this.state = 225;
				this.match(TrabalhoCompiladoresParser.RBRACE);
				}
				break;
			default:
				throw new NoViableAltException(this);
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public caseStatement(): CaseStatementContext {
		let _localctx: CaseStatementContext = new CaseStatementContext(this._ctx, this.state);
		this.enterRule(_localctx, 34, TrabalhoCompiladoresParser.RULE_caseStatement);
		let _la: number;
		try {
			this.enterOuterAlt(_localctx, 1);
			{
			this.state = 229;
			this.match(TrabalhoCompiladoresParser.CASE);
			this.state = 230;
			this.constantExpression();
			this.state = 231;
			this.match(TrabalhoCompiladoresParser.COLON);
			this.state = 235;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			while ((((_la) & ~0x1F) === 0 && ((1 << _la) & ((1 << TrabalhoCompiladoresParser.INT) | (1 << TrabalhoCompiladoresParser.FLOAT) | (1 << TrabalhoCompiladoresParser.CHAR) | (1 << TrabalhoCompiladoresParser.STRING) | (1 << TrabalhoCompiladoresParser.IF) | (1 << TrabalhoCompiladoresParser.SWITCH) | (1 << TrabalhoCompiladoresParser.FOR) | (1 << TrabalhoCompiladoresParser.WHILE) | (1 << TrabalhoCompiladoresParser.DO) | (1 << TrabalhoCompiladoresParser.RETURN) | (1 << TrabalhoCompiladoresParser.PRINTF) | (1 << TrabalhoCompiladoresParser.SCANF) | (1 << TrabalhoCompiladoresParser.GETS) | (1 << TrabalhoCompiladoresParser.PUTS) | (1 << TrabalhoCompiladoresParser.STRUCT) | (1 << TrabalhoCompiladoresParser.UNION) | (1 << TrabalhoCompiladoresParser.ADD) | (1 << TrabalhoCompiladoresParser.SUB))) !== 0) || ((((_la - 37)) & ~0x1F) === 0 && ((1 << (_la - 37)) & ((1 << (TrabalhoCompiladoresParser.LOGICAL_NOT - 37)) | (1 << (TrabalhoCompiladoresParser.LPAREN - 37)) | (1 << (TrabalhoCompiladoresParser.LBRACE - 37)) | (1 << (TrabalhoCompiladoresParser.SEMICOLON - 37)) | (1 << (TrabalhoCompiladoresParser.ID - 37)) | (1 << (TrabalhoCompiladoresParser.INT_CONSTANT - 37)) | (1 << (TrabalhoCompiladoresParser.FLOAT_CONSTANT - 37)) | (1 << (TrabalhoCompiladoresParser.CHAR_LITERAL - 37)) | (1 << (TrabalhoCompiladoresParser.STRING_LITERAL - 37)))) !== 0)) {
				{
				{
				this.state = 232;
				this.statement();
				}
				}
				this.state = 237;
				this._errHandler.sync(this);
				_la = this._input.LA(1);
			}
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public defaultStatement(): DefaultStatementContext {
		let _localctx: DefaultStatementContext = new DefaultStatementContext(this._ctx, this.state);
		this.enterRule(_localctx, 36, TrabalhoCompiladoresParser.RULE_defaultStatement);
		let _la: number;
		try {
			this.enterOuterAlt(_localctx, 1);
			{
			this.state = 238;
			this.match(TrabalhoCompiladoresParser.DEFAULT);
			this.state = 239;
			this.match(TrabalhoCompiladoresParser.COLON);
			this.state = 243;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			while ((((_la) & ~0x1F) === 0 && ((1 << _la) & ((1 << TrabalhoCompiladoresParser.INT) | (1 << TrabalhoCompiladoresParser.FLOAT) | (1 << TrabalhoCompiladoresParser.CHAR) | (1 << TrabalhoCompiladoresParser.STRING) | (1 << TrabalhoCompiladoresParser.IF) | (1 << TrabalhoCompiladoresParser.SWITCH) | (1 << TrabalhoCompiladoresParser.FOR) | (1 << TrabalhoCompiladoresParser.WHILE) | (1 << TrabalhoCompiladoresParser.DO) | (1 << TrabalhoCompiladoresParser.RETURN) | (1 << TrabalhoCompiladoresParser.PRINTF) | (1 << TrabalhoCompiladoresParser.SCANF) | (1 << TrabalhoCompiladoresParser.GETS) | (1 << TrabalhoCompiladoresParser.PUTS) | (1 << TrabalhoCompiladoresParser.STRUCT) | (1 << TrabalhoCompiladoresParser.UNION) | (1 << TrabalhoCompiladoresParser.ADD) | (1 << TrabalhoCompiladoresParser.SUB))) !== 0) || ((((_la - 37)) & ~0x1F) === 0 && ((1 << (_la - 37)) & ((1 << (TrabalhoCompiladoresParser.LOGICAL_NOT - 37)) | (1 << (TrabalhoCompiladoresParser.LPAREN - 37)) | (1 << (TrabalhoCompiladoresParser.LBRACE - 37)) | (1 << (TrabalhoCompiladoresParser.SEMICOLON - 37)) | (1 << (TrabalhoCompiladoresParser.ID - 37)) | (1 << (TrabalhoCompiladoresParser.INT_CONSTANT - 37)) | (1 << (TrabalhoCompiladoresParser.FLOAT_CONSTANT - 37)) | (1 << (TrabalhoCompiladoresParser.CHAR_LITERAL - 37)) | (1 << (TrabalhoCompiladoresParser.STRING_LITERAL - 37)))) !== 0)) {
				{
				{
				this.state = 240;
				this.statement();
				}
				}
				this.state = 245;
				this._errHandler.sync(this);
				_la = this._input.LA(1);
			}
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public iterationStatement(): IterationStatementContext {
		let _localctx: IterationStatementContext = new IterationStatementContext(this._ctx, this.state);
		this.enterRule(_localctx, 38, TrabalhoCompiladoresParser.RULE_iterationStatement);
		let _la: number;
		try {
			this.state = 270;
			this._errHandler.sync(this);
			switch (this._input.LA(1)) {
			case TrabalhoCompiladoresParser.WHILE:
				this.enterOuterAlt(_localctx, 1);
				{
				this.state = 246;
				this.match(TrabalhoCompiladoresParser.WHILE);
				this.state = 247;
				this.match(TrabalhoCompiladoresParser.LPAREN);
				this.state = 248;
				this.expression();
				this.state = 249;
				this.match(TrabalhoCompiladoresParser.RPAREN);
				this.state = 250;
				this.statement();
				}
				break;
			case TrabalhoCompiladoresParser.DO:
				this.enterOuterAlt(_localctx, 2);
				{
				this.state = 252;
				this.match(TrabalhoCompiladoresParser.DO);
				this.state = 253;
				this.statement();
				this.state = 254;
				this.match(TrabalhoCompiladoresParser.WHILE);
				this.state = 255;
				this.match(TrabalhoCompiladoresParser.LPAREN);
				this.state = 256;
				this.expression();
				this.state = 257;
				this.match(TrabalhoCompiladoresParser.RPAREN);
				this.state = 258;
				this.match(TrabalhoCompiladoresParser.SEMICOLON);
				}
				break;
			case TrabalhoCompiladoresParser.FOR:
				this.enterOuterAlt(_localctx, 3);
				{
				this.state = 260;
				this.match(TrabalhoCompiladoresParser.FOR);
				this.state = 261;
				this.match(TrabalhoCompiladoresParser.LPAREN);
				this.state = 262;
				this.expressionStatement();
				this.state = 263;
				this.expressionStatement();
				this.state = 265;
				this._errHandler.sync(this);
				_la = this._input.LA(1);
				if (((((_la - 30)) & ~0x1F) === 0 && ((1 << (_la - 30)) & ((1 << (TrabalhoCompiladoresParser.ADD - 30)) | (1 << (TrabalhoCompiladoresParser.SUB - 30)) | (1 << (TrabalhoCompiladoresParser.LOGICAL_NOT - 30)) | (1 << (TrabalhoCompiladoresParser.LPAREN - 30)) | (1 << (TrabalhoCompiladoresParser.ID - 30)) | (1 << (TrabalhoCompiladoresParser.INT_CONSTANT - 30)) | (1 << (TrabalhoCompiladoresParser.FLOAT_CONSTANT - 30)) | (1 << (TrabalhoCompiladoresParser.CHAR_LITERAL - 30)) | (1 << (TrabalhoCompiladoresParser.STRING_LITERAL - 30)))) !== 0)) {
					{
					this.state = 264;
					this.expression();
					}
				}

				this.state = 267;
				this.match(TrabalhoCompiladoresParser.RPAREN);
				this.state = 268;
				this.statement();
				}
				break;
			default:
				throw new NoViableAltException(this);
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public expression(): ExpressionContext {
		let _localctx: ExpressionContext = new ExpressionContext(this._ctx, this.state);
		this.enterRule(_localctx, 40, TrabalhoCompiladoresParser.RULE_expression);
		try {
			this.enterOuterAlt(_localctx, 1);
			{
			this.state = 272;
			this.assignmentExpression();
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public assignmentExpression(): AssignmentExpressionContext {
		let _localctx: AssignmentExpressionContext = new AssignmentExpressionContext(this._ctx, this.state);
		this.enterRule(_localctx, 42, TrabalhoCompiladoresParser.RULE_assignmentExpression);
		try {
			this.state = 279;
			this._errHandler.sync(this);
			switch ( this.interpreter.adaptivePredict(this._input, 28, this._ctx) ) {
			case 1:
				this.enterOuterAlt(_localctx, 1);
				{
				this.state = 274;
				this.logicalOrExpression();
				}
				break;

			case 2:
				this.enterOuterAlt(_localctx, 2);
				{
				this.state = 275;
				this.unaryExpression();
				{
				this.state = 276;
				this.match(TrabalhoCompiladoresParser.ASSIGN);
				}
				this.state = 277;
				this.assignmentExpression();
				}
				break;
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public logicalOrExpression(): LogicalOrExpressionContext {
		let _localctx: LogicalOrExpressionContext = new LogicalOrExpressionContext(this._ctx, this.state);
		this.enterRule(_localctx, 44, TrabalhoCompiladoresParser.RULE_logicalOrExpression);
		let _la: number;
		try {
			this.enterOuterAlt(_localctx, 1);
			{
			this.state = 281;
			this.logicalAndExpression();
			this.state = 286;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			while (_la === TrabalhoCompiladoresParser.LOGICAL_OR) {
				{
				{
				this.state = 282;
				this.match(TrabalhoCompiladoresParser.LOGICAL_OR);
				this.state = 283;
				this.logicalAndExpression();
				}
				}
				this.state = 288;
				this._errHandler.sync(this);
				_la = this._input.LA(1);
			}
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public logicalAndExpression(): LogicalAndExpressionContext {
		let _localctx: LogicalAndExpressionContext = new LogicalAndExpressionContext(this._ctx, this.state);
		this.enterRule(_localctx, 46, TrabalhoCompiladoresParser.RULE_logicalAndExpression);
		let _la: number;
		try {
			this.enterOuterAlt(_localctx, 1);
			{
			this.state = 289;
			this.equalityExpression();
			this.state = 294;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			while (_la === TrabalhoCompiladoresParser.LOGICAL_AND) {
				{
				{
				this.state = 290;
				this.match(TrabalhoCompiladoresParser.LOGICAL_AND);
				this.state = 291;
				this.equalityExpression();
				}
				}
				this.state = 296;
				this._errHandler.sync(this);
				_la = this._input.LA(1);
			}
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public equalityExpression(): EqualityExpressionContext {
		let _localctx: EqualityExpressionContext = new EqualityExpressionContext(this._ctx, this.state);
		this.enterRule(_localctx, 48, TrabalhoCompiladoresParser.RULE_equalityExpression);
		let _la: number;
		try {
			this.enterOuterAlt(_localctx, 1);
			{
			this.state = 297;
			this.relationalExpression();
			this.state = 302;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			while (_la === TrabalhoCompiladoresParser.EQUAL || _la === TrabalhoCompiladoresParser.NOT_EQUAL) {
				{
				{
				this.state = 298;
				_la = this._input.LA(1);
				if (!(_la === TrabalhoCompiladoresParser.EQUAL || _la === TrabalhoCompiladoresParser.NOT_EQUAL)) {
				this._errHandler.recoverInline(this);
				} else {
					if (this._input.LA(1) === Token.EOF) {
						this.matchedEOF = true;
					}

					this._errHandler.reportMatch(this);
					this.consume();
				}
				this.state = 299;
				this.relationalExpression();
				}
				}
				this.state = 304;
				this._errHandler.sync(this);
				_la = this._input.LA(1);
			}
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public relationalExpression(): RelationalExpressionContext {
		let _localctx: RelationalExpressionContext = new RelationalExpressionContext(this._ctx, this.state);
		this.enterRule(_localctx, 50, TrabalhoCompiladoresParser.RULE_relationalExpression);
		let _la: number;
		try {
			this.enterOuterAlt(_localctx, 1);
			{
			this.state = 305;
			this.additiveExpression();
			this.state = 310;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			while ((((_la) & ~0x1F) === 0 && ((1 << _la) & ((1 << TrabalhoCompiladoresParser.LESS) | (1 << TrabalhoCompiladoresParser.GREATER) | (1 << TrabalhoCompiladoresParser.LESS_EQUAL) | (1 << TrabalhoCompiladoresParser.GREATER_EQUAL))) !== 0)) {
				{
				{
				this.state = 306;
				_la = this._input.LA(1);
				if (!((((_la) & ~0x1F) === 0 && ((1 << _la) & ((1 << TrabalhoCompiladoresParser.LESS) | (1 << TrabalhoCompiladoresParser.GREATER) | (1 << TrabalhoCompiladoresParser.LESS_EQUAL) | (1 << TrabalhoCompiladoresParser.GREATER_EQUAL))) !== 0))) {
				this._errHandler.recoverInline(this);
				} else {
					if (this._input.LA(1) === Token.EOF) {
						this.matchedEOF = true;
					}

					this._errHandler.reportMatch(this);
					this.consume();
				}
				this.state = 307;
				this.additiveExpression();
				}
				}
				this.state = 312;
				this._errHandler.sync(this);
				_la = this._input.LA(1);
			}
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public additiveExpression(): AdditiveExpressionContext {
		let _localctx: AdditiveExpressionContext = new AdditiveExpressionContext(this._ctx, this.state);
		this.enterRule(_localctx, 52, TrabalhoCompiladoresParser.RULE_additiveExpression);
		let _la: number;
		try {
			this.enterOuterAlt(_localctx, 1);
			{
			this.state = 313;
			this.multiplicativeExpression();
			this.state = 318;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			while (_la === TrabalhoCompiladoresParser.ADD || _la === TrabalhoCompiladoresParser.SUB) {
				{
				{
				this.state = 314;
				_la = this._input.LA(1);
				if (!(_la === TrabalhoCompiladoresParser.ADD || _la === TrabalhoCompiladoresParser.SUB)) {
				this._errHandler.recoverInline(this);
				} else {
					if (this._input.LA(1) === Token.EOF) {
						this.matchedEOF = true;
					}

					this._errHandler.reportMatch(this);
					this.consume();
				}
				this.state = 315;
				this.multiplicativeExpression();
				}
				}
				this.state = 320;
				this._errHandler.sync(this);
				_la = this._input.LA(1);
			}
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public multiplicativeExpression(): MultiplicativeExpressionContext {
		let _localctx: MultiplicativeExpressionContext = new MultiplicativeExpressionContext(this._ctx, this.state);
		this.enterRule(_localctx, 54, TrabalhoCompiladoresParser.RULE_multiplicativeExpression);
		let _la: number;
		try {
			this.enterOuterAlt(_localctx, 1);
			{
			this.state = 321;
			this.unaryExpression();
			this.state = 326;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			while (((((_la - 32)) & ~0x1F) === 0 && ((1 << (_la - 32)) & ((1 << (TrabalhoCompiladoresParser.MUL - 32)) | (1 << (TrabalhoCompiladoresParser.DIV - 32)) | (1 << (TrabalhoCompiladoresParser.MOD - 32)))) !== 0)) {
				{
				{
				this.state = 322;
				_la = this._input.LA(1);
				if (!(((((_la - 32)) & ~0x1F) === 0 && ((1 << (_la - 32)) & ((1 << (TrabalhoCompiladoresParser.MUL - 32)) | (1 << (TrabalhoCompiladoresParser.DIV - 32)) | (1 << (TrabalhoCompiladoresParser.MOD - 32)))) !== 0))) {
				this._errHandler.recoverInline(this);
				} else {
					if (this._input.LA(1) === Token.EOF) {
						this.matchedEOF = true;
					}

					this._errHandler.reportMatch(this);
					this.consume();
				}
				this.state = 323;
				this.unaryExpression();
				}
				}
				this.state = 328;
				this._errHandler.sync(this);
				_la = this._input.LA(1);
			}
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public unaryExpression(): UnaryExpressionContext {
		let _localctx: UnaryExpressionContext = new UnaryExpressionContext(this._ctx, this.state);
		this.enterRule(_localctx, 56, TrabalhoCompiladoresParser.RULE_unaryExpression);
		let _la: number;
		try {
			this.state = 332;
			this._errHandler.sync(this);
			switch (this._input.LA(1)) {
			case TrabalhoCompiladoresParser.LPAREN:
			case TrabalhoCompiladoresParser.ID:
			case TrabalhoCompiladoresParser.INT_CONSTANT:
			case TrabalhoCompiladoresParser.FLOAT_CONSTANT:
			case TrabalhoCompiladoresParser.CHAR_LITERAL:
			case TrabalhoCompiladoresParser.STRING_LITERAL:
				this.enterOuterAlt(_localctx, 1);
				{
				this.state = 329;
				this.postfixExpression();
				}
				break;
			case TrabalhoCompiladoresParser.ADD:
			case TrabalhoCompiladoresParser.SUB:
			case TrabalhoCompiladoresParser.LOGICAL_NOT:
				this.enterOuterAlt(_localctx, 2);
				{
				this.state = 330;
				_la = this._input.LA(1);
				if (!(((((_la - 30)) & ~0x1F) === 0 && ((1 << (_la - 30)) & ((1 << (TrabalhoCompiladoresParser.ADD - 30)) | (1 << (TrabalhoCompiladoresParser.SUB - 30)) | (1 << (TrabalhoCompiladoresParser.LOGICAL_NOT - 30)))) !== 0))) {
				this._errHandler.recoverInline(this);
				} else {
					if (this._input.LA(1) === Token.EOF) {
						this.matchedEOF = true;
					}

					this._errHandler.reportMatch(this);
					this.consume();
				}
				this.state = 331;
				this.unaryExpression();
				}
				break;
			default:
				throw new NoViableAltException(this);
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public postfixExpression(): PostfixExpressionContext {
		let _localctx: PostfixExpressionContext = new PostfixExpressionContext(this._ctx, this.state);
		this.enterRule(_localctx, 58, TrabalhoCompiladoresParser.RULE_postfixExpression);
		let _la: number;
		try {
			this.enterOuterAlt(_localctx, 1);
			{
			this.state = 334;
			this.primaryExpression();
			this.state = 348;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			while (((((_la - 38)) & ~0x1F) === 0 && ((1 << (_la - 38)) & ((1 << (TrabalhoCompiladoresParser.DOT - 38)) | (1 << (TrabalhoCompiladoresParser.LPAREN - 38)) | (1 << (TrabalhoCompiladoresParser.LBRACK - 38)))) !== 0)) {
				{
				this.state = 346;
				this._errHandler.sync(this);
				switch (this._input.LA(1)) {
				case TrabalhoCompiladoresParser.DOT:
					{
					this.state = 335;
					this.match(TrabalhoCompiladoresParser.DOT);
					this.state = 336;
					this.match(TrabalhoCompiladoresParser.ID);
					}
					break;
				case TrabalhoCompiladoresParser.LPAREN:
					{
					this.state = 337;
					this.match(TrabalhoCompiladoresParser.LPAREN);
					this.state = 339;
					this._errHandler.sync(this);
					_la = this._input.LA(1);
					if (((((_la - 30)) & ~0x1F) === 0 && ((1 << (_la - 30)) & ((1 << (TrabalhoCompiladoresParser.ADD - 30)) | (1 << (TrabalhoCompiladoresParser.SUB - 30)) | (1 << (TrabalhoCompiladoresParser.LOGICAL_NOT - 30)) | (1 << (TrabalhoCompiladoresParser.LPAREN - 30)) | (1 << (TrabalhoCompiladoresParser.ID - 30)) | (1 << (TrabalhoCompiladoresParser.INT_CONSTANT - 30)) | (1 << (TrabalhoCompiladoresParser.FLOAT_CONSTANT - 30)) | (1 << (TrabalhoCompiladoresParser.CHAR_LITERAL - 30)) | (1 << (TrabalhoCompiladoresParser.STRING_LITERAL - 30)))) !== 0)) {
						{
						this.state = 338;
						this.expressionList();
						}
					}

					this.state = 341;
					this.match(TrabalhoCompiladoresParser.RPAREN);
					}
					break;
				case TrabalhoCompiladoresParser.LBRACK:
					{
					this.state = 342;
					this.match(TrabalhoCompiladoresParser.LBRACK);
					this.state = 343;
					this.expression();
					this.state = 344;
					this.match(TrabalhoCompiladoresParser.RBRACK);
					}
					break;
				default:
					throw new NoViableAltException(this);
				}
				}
				this.state = 350;
				this._errHandler.sync(this);
				_la = this._input.LA(1);
			}
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public primaryExpression(): PrimaryExpressionContext {
		let _localctx: PrimaryExpressionContext = new PrimaryExpressionContext(this._ctx, this.state);
		this.enterRule(_localctx, 60, TrabalhoCompiladoresParser.RULE_primaryExpression);
		try {
			this.state = 358;
			this._errHandler.sync(this);
			switch (this._input.LA(1)) {
			case TrabalhoCompiladoresParser.ID:
				this.enterOuterAlt(_localctx, 1);
				{
				this.state = 351;
				this.match(TrabalhoCompiladoresParser.ID);
				}
				break;
			case TrabalhoCompiladoresParser.INT_CONSTANT:
			case TrabalhoCompiladoresParser.FLOAT_CONSTANT:
			case TrabalhoCompiladoresParser.CHAR_LITERAL:
				this.enterOuterAlt(_localctx, 2);
				{
				this.state = 352;
				this.constant();
				}
				break;
			case TrabalhoCompiladoresParser.STRING_LITERAL:
				this.enterOuterAlt(_localctx, 3);
				{
				this.state = 353;
				this.match(TrabalhoCompiladoresParser.STRING_LITERAL);
				}
				break;
			case TrabalhoCompiladoresParser.LPAREN:
				this.enterOuterAlt(_localctx, 4);
				{
				this.state = 354;
				this.match(TrabalhoCompiladoresParser.LPAREN);
				this.state = 355;
				this.expression();
				this.state = 356;
				this.match(TrabalhoCompiladoresParser.RPAREN);
				}
				break;
			default:
				throw new NoViableAltException(this);
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public expressionList(): ExpressionListContext {
		let _localctx: ExpressionListContext = new ExpressionListContext(this._ctx, this.state);
		this.enterRule(_localctx, 62, TrabalhoCompiladoresParser.RULE_expressionList);
		let _la: number;
		try {
			this.enterOuterAlt(_localctx, 1);
			{
			this.state = 360;
			this.expression();
			this.state = 365;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			while (_la === TrabalhoCompiladoresParser.COMMA) {
				{
				{
				this.state = 361;
				this.match(TrabalhoCompiladoresParser.COMMA);
				this.state = 362;
				this.expression();
				}
				}
				this.state = 367;
				this._errHandler.sync(this);
				_la = this._input.LA(1);
			}
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public constantExpression(): ConstantExpressionContext {
		let _localctx: ConstantExpressionContext = new ConstantExpressionContext(this._ctx, this.state);
		this.enterRule(_localctx, 64, TrabalhoCompiladoresParser.RULE_constantExpression);
		try {
			this.enterOuterAlt(_localctx, 1);
			{
			this.state = 368;
			this.expression();
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public constant(): ConstantContext {
		let _localctx: ConstantContext = new ConstantContext(this._ctx, this.state);
		this.enterRule(_localctx, 66, TrabalhoCompiladoresParser.RULE_constant);
		let _la: number;
		try {
			this.enterOuterAlt(_localctx, 1);
			{
			this.state = 370;
			_la = this._input.LA(1);
			if (!(((((_la - 49)) & ~0x1F) === 0 && ((1 << (_la - 49)) & ((1 << (TrabalhoCompiladoresParser.INT_CONSTANT - 49)) | (1 << (TrabalhoCompiladoresParser.FLOAT_CONSTANT - 49)) | (1 << (TrabalhoCompiladoresParser.CHAR_LITERAL - 49)))) !== 0))) {
			this._errHandler.recoverInline(this);
			} else {
				if (this._input.LA(1) === Token.EOF) {
					this.matchedEOF = true;
				}

				this._errHandler.reportMatch(this);
				this.consume();
			}
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}

	public static readonly _serializedATN: string =
		"\x03\uC91D\uCABA\u058D\uAFBA\u4F53\u0607\uEA8B\uC241\x039\u0177\x04\x02" +
		"\t\x02\x04\x03\t\x03\x04\x04\t\x04\x04\x05\t\x05\x04\x06\t\x06\x04\x07" +
		"\t\x07\x04\b\t\b\x04\t\t\t\x04\n\t\n\x04\v\t\v\x04\f\t\f\x04\r\t\r\x04" +
		"\x0E\t\x0E\x04\x0F\t\x0F\x04\x10\t\x10\x04\x11\t\x11\x04\x12\t\x12\x04" +
		"\x13\t\x13\x04\x14\t\x14\x04\x15\t\x15\x04\x16\t\x16\x04\x17\t\x17\x04" +
		"\x18\t\x18\x04\x19\t\x19\x04\x1A\t\x1A\x04\x1B\t\x1B\x04\x1C\t\x1C\x04" +
		"\x1D\t\x1D\x04\x1E\t\x1E\x04\x1F\t\x1F\x04 \t \x04!\t!\x04\"\t\"\x04#" +
		"\t#\x03\x02\x06\x02H\n\x02\r\x02\x0E\x02I\x03\x02\x03\x02\x03\x03\x03" +
		"\x03\x03\x03\x05\x03Q\n\x03\x03\x04\x03\x04\x03\x04\x03\x04\x03\x04\x05" +
		"\x04X\n\x04\x03\x05\x03\x05\x05\x05\\\n\x05\x03\x05\x03\x05\x03\x05\x05" +
		"\x05a\n\x05\x03\x05\x03\x05\x03\x05\x03\x06\x03\x06\x03\x06\x07\x06i\n" +
		"\x06\f\x06\x0E\x06l\v\x06\x03\x07\x03\x07\x03\x07\x03\x07\x05\x07r\n\x07" +
		"\x03\x07\x07\x07u\n\x07\f\x07\x0E\x07x\v\x07\x03\b\x03\b\x07\b|\n\b\f" +
		"\b\x0E\b\x7F\v\b\x03\b\x03\b\x03\t\x03\t\x05\t\x85\n\t\x03\t\x03\t\x03" +
		"\n\x03\n\x03\n\x03\n\x05\n\x8D\n\n\x03\n\x07\n\x90\n\n\f\n\x0E\n\x93\v" +
		"\n\x03\n\x03\n\x05\n\x97\n\n\x03\v\x03\v\x03\v\x03\v\x03\v\x05\v\x9E\n" +
		"\v\x03\f\x03\f\x05\f\xA2\n\f\x03\f\x03\f\x03\f\x03\f\x06\f\xA8\n\f\r\f" +
		"\x0E\f\xA9\x03\f\x03\f\x03\r\x03\r\x03\r\x03\x0E\x03\x0E\x03\x0E\x03\x0E" +
		"\x03\x0E\x03\x0E\x03\x0E\x05\x0E\xB8\n\x0E\x03\x0F\x03\x0F\x05\x0F\xBC" +
		"\n\x0F\x03\x0F\x03\x0F\x03\x10\x05\x10\xC1\n\x10\x03\x10\x03\x10\x03\x11" +
		"\x03\x11\x03\x11\x05\x11\xC8\n\x11\x03\x11\x03\x11\x03\x11\x03\x12\x03" +
		"\x12\x03\x12\x03\x12\x03\x12\x03\x12\x03\x12\x05\x12\xD4\n\x12\x03\x12" +
		"\x03\x12\x03\x12\x03\x12\x03\x12\x03\x12\x07\x12\xDC\n\x12\f\x12\x0E\x12" +
		"\xDF\v\x12\x03\x12\x05\x12\xE2\n\x12\x03\x12\x03\x12\x05\x12\xE6\n\x12" +
		"\x03\x13\x03\x13\x03\x13\x03\x13\x07\x13\xEC\n\x13\f\x13\x0E\x13\xEF\v" +
		"\x13\x03\x14\x03\x14\x03\x14\x07\x14\xF4\n\x14\f\x14\x0E\x14\xF7\v\x14" +
		"\x03\x15\x03\x15\x03\x15\x03\x15\x03\x15\x03\x15\x03\x15\x03\x15\x03\x15" +
		"\x03\x15\x03\x15\x03\x15\x03\x15\x03\x15\x03\x15\x03\x15\x03\x15\x03\x15" +
		"\x03\x15\x05\x15\u010C\n\x15\x03\x15\x03\x15\x03\x15\x05\x15\u0111\n\x15" +
		"\x03\x16\x03\x16\x03\x17\x03\x17\x03\x17\x03\x17\x03\x17\x05\x17\u011A" +
		"\n\x17\x03\x18\x03\x18\x03\x18\x07\x18\u011F\n\x18\f\x18\x0E\x18\u0122" +
		"\v\x18\x03\x19\x03\x19\x03\x19\x07\x19\u0127\n\x19\f\x19\x0E\x19\u012A" +
		"\v\x19\x03\x1A\x03\x1A\x03\x1A\x07\x1A\u012F\n\x1A\f\x1A\x0E\x1A\u0132" +
		"\v\x1A\x03\x1B\x03\x1B\x03\x1B\x07\x1B\u0137\n\x1B\f\x1B\x0E\x1B\u013A" +
		"\v\x1B\x03\x1C\x03\x1C\x03\x1C\x07\x1C\u013F\n\x1C\f\x1C\x0E\x1C\u0142" +
		"\v\x1C\x03\x1D\x03\x1D\x03\x1D\x07\x1D\u0147\n\x1D\f\x1D\x0E\x1D\u014A" +
		"\v\x1D\x03\x1E\x03\x1E\x03\x1E\x05\x1E\u014F\n\x1E\x03\x1F\x03\x1F\x03" +
		"\x1F\x03\x1F\x03\x1F\x05\x1F\u0156\n\x1F\x03\x1F\x03\x1F\x03\x1F\x03\x1F" +
		"\x03\x1F\x07\x1F\u015D\n\x1F\f\x1F\x0E\x1F\u0160\v\x1F\x03 \x03 \x03 " +
		"\x03 \x03 \x03 \x03 \x05 \u0169\n \x03!\x03!\x03!\x07!\u016E\n!\f!\x0E" +
		"!\u0171\v!\x03\"\x03\"\x03#\x03#\x03#\x02\x02\x02$\x02\x02\x04\x02\x06" +
		"\x02\b\x02\n\x02\f\x02\x0E\x02\x10\x02\x12\x02\x14\x02\x16\x02\x18\x02" +
		"\x1A\x02\x1C\x02\x1E\x02 \x02\"\x02$\x02&\x02(\x02*\x02,\x02.\x020\x02" +
		"2\x024\x026\x028\x02:\x02<\x02>\x02@\x02B\x02D\x02\x02\n\x03\x02\x15\x16" +
		"\x03\x02\x11\x14\x03\x02\x1A\x1B\x03\x02\x1C\x1F\x03\x02 !\x03\x02\"$" +
		"\x04\x02 !\'\'\x03\x0235\x02\u018A\x02G\x03\x02\x02\x02\x04P\x03\x02\x02" +
		"\x02\x06W\x03\x02\x02\x02\b[\x03\x02\x02\x02\ne\x03\x02\x02\x02\fm\x03" +
		"\x02\x02\x02\x0Ey\x03\x02\x02\x02\x10\x84\x03\x02\x02\x02\x12\x88\x03" +
		"\x02\x02\x02\x14\x9D\x03\x02\x02\x02\x16\x9F\x03\x02\x02\x02\x18\xAD\x03" +
		"\x02\x02\x02\x1A\xB7\x03\x02\x02\x02\x1C\xB9\x03\x02\x02\x02\x1E\xC0\x03" +
		"\x02\x02\x02 \xC4\x03\x02\x02\x02\"\xE5\x03\x02\x02\x02$\xE7\x03\x02\x02" +
		"\x02&\xF0\x03\x02\x02\x02(\u0110\x03\x02\x02\x02*\u0112\x03\x02\x02\x02" +
		",\u0119\x03\x02\x02\x02.\u011B\x03\x02\x02\x020\u0123\x03\x02\x02\x02" +
		"2\u012B\x03\x02\x02\x024\u0133\x03\x02\x02\x026\u013B\x03\x02\x02\x02" +
		"8\u0143\x03\x02\x02\x02:\u014E\x03\x02\x02\x02<\u0150\x03\x02\x02\x02" +
		">\u0168\x03\x02\x02\x02@\u016A\x03\x02\x02\x02B\u0172\x03\x02\x02\x02" +
		"D\u0174\x03\x02\x02\x02FH\x05\x04\x03\x02GF\x03\x02\x02\x02HI\x03\x02" +
		"\x02\x02IG\x03\x02\x02\x02IJ\x03\x02\x02\x02JK\x03\x02\x02\x02KL\x07\x02" +
		"\x02\x03L\x03\x03\x02\x02\x02MQ\x05\x06\x04\x02NQ\x05\b\x05\x02OQ\x05" +
		"\x10\t\x02PM\x03\x02\x02\x02PN\x03\x02\x02\x02PO\x03\x02\x02\x02Q\x05" +
		"\x03\x02\x02\x02RS\x07\x17\x02\x02SX\x076\x02\x02TU\x07\x18\x02\x02UV" +
		"\x072\x02\x02VX\x05*\x16\x02WR\x03\x02\x02\x02WT\x03\x02\x02\x02X\x07" +
		"\x03\x02\x02\x02Y\\\x05\x14\v\x02Z\\\x07\x07\x02\x02[Y\x03\x02\x02\x02" +
		"[Z\x03\x02\x02\x02\\]\x03\x02\x02\x02]^\x072\x02\x02^`\x07)\x02\x02_a" +
		"\x05\n\x06\x02`_\x03\x02\x02\x02`a\x03\x02\x02\x02ab\x03\x02\x02\x02b" +
		"c\x07*\x02\x02cd\x05\x0E\b\x02d\t\x03\x02\x02\x02ej\x05\f\x07\x02fg\x07" +
		"0\x02\x02gi\x05\f\x07\x02hf\x03\x02\x02\x02il\x03\x02\x02\x02jh\x03\x02" +
		"\x02\x02jk\x03\x02\x02\x02k\v\x03\x02\x02\x02lj\x03\x02\x02\x02mn\x05" +
		"\x14\v\x02nv\x072\x02\x02oq\x07-\x02\x02pr\x05*\x16\x02qp\x03\x02\x02" +
		"\x02qr\x03\x02\x02\x02rs\x03\x02\x02\x02su\x07.\x02\x02to\x03\x02\x02" +
		"\x02ux\x03\x02\x02\x02vt\x03\x02\x02\x02vw\x03\x02\x02\x02w\r\x03\x02" +
		"\x02\x02xv\x03\x02\x02\x02y}\x07+\x02\x02z|\x05\x1A\x0E\x02{z\x03\x02" +
		"\x02\x02|\x7F\x03\x02\x02\x02}{\x03\x02\x02\x02}~\x03\x02\x02\x02~\x80" +
		"\x03\x02\x02\x02\x7F}\x03\x02\x02\x02\x80\x81\x07,\x02\x02\x81\x0F\x03" +
		"\x02\x02\x02\x82\x85\x05\x12\n\x02\x83\x85\x05\x16\f\x02\x84\x82\x03\x02" +
		"\x02\x02\x84\x83\x03\x02\x02\x02\x85\x86\x03\x02\x02\x02\x86\x87\x07/" +
		"\x02\x02\x87\x11\x03\x02\x02\x02\x88\x89\x05\x14\v\x02\x89\x91\x072\x02" +
		"\x02\x8A\x8C\x07-\x02\x02\x8B\x8D\x05*\x16\x02\x8C\x8B\x03\x02\x02\x02" +
		"\x8C\x8D\x03\x02\x02\x02\x8D\x8E\x03\x02\x02\x02\x8E\x90\x07.\x02\x02" +
		"\x8F\x8A\x03\x02\x02\x02\x90\x93\x03\x02\x02\x02\x91\x8F\x03\x02\x02\x02" +
		"\x91\x92\x03\x02\x02\x02\x92\x96\x03\x02\x02\x02\x93\x91\x03\x02\x02\x02" +
		"\x94\x95\x07\x19\x02\x02\x95\x97\x05*\x16\x02\x96\x94\x03\x02\x02\x02" +
		"\x96\x97\x03\x02\x02\x02\x97\x13\x03\x02\x02\x02\x98\x9E\x07\x03\x02\x02" +
		"\x99\x9E\x07\x04\x02\x02\x9A\x9E\x07\x05\x02\x02\x9B\x9E\x07\x06\x02\x02" +
		"\x9C\x9E\x05\x18\r\x02\x9D\x98\x03\x02\x02\x02\x9D\x99\x03\x02\x02\x02" +
		"\x9D\x9A\x03\x02\x02\x02\x9D\x9B\x03\x02\x02\x02\x9D\x9C\x03\x02\x02\x02" +
		"\x9E\x15\x03\x02\x02\x02\x9F\xA1\t\x02\x02\x02\xA0\xA2\x072\x02\x02\xA1" +
		"\xA0\x03\x02\x02\x02\xA1\xA2\x03\x02\x02\x02\xA2\xA3\x03\x02\x02\x02\xA3" +
		"\xA7\x07+\x02\x02\xA4\xA5\x05\x12\n\x02\xA5\xA6\x07/\x02\x02\xA6\xA8\x03" +
		"\x02\x02\x02\xA7\xA4\x03\x02\x02\x02\xA8\xA9\x03\x02\x02\x02\xA9\xA7\x03" +
		"\x02\x02\x02\xA9\xAA\x03\x02\x02\x02\xAA\xAB\x03\x02\x02\x02\xAB\xAC\x07" +
		",\x02\x02\xAC\x17\x03\x02\x02\x02\xAD\xAE\t\x02\x02\x02\xAE\xAF\x072\x02" +
		"\x02\xAF\x19\x03\x02\x02\x02\xB0\xB8\x05\x0E\b\x02\xB1\xB8\x05\x10\t\x02" +
		"\xB2\xB8\x05\x1E\x10\x02\xB3\xB8\x05\"\x12\x02\xB4\xB8\x05(\x15\x02\xB5" +
		"\xB8\x05 \x11\x02\xB6\xB8\x05\x1C\x0F\x02\xB7\xB0\x03\x02\x02\x02\xB7" +
		"\xB1\x03\x02\x02\x02\xB7\xB2\x03\x02\x02\x02\xB7\xB3\x03\x02\x02\x02\xB7" +
		"\xB4\x03\x02\x02\x02\xB7\xB5\x03\x02\x02\x02\xB7\xB6\x03\x02\x02\x02\xB8" +
		"\x1B\x03\x02\x02\x02\xB9\xBB\x07\x10\x02\x02\xBA\xBC\x05*\x16\x02\xBB" +
		"\xBA\x03\x02\x02\x02\xBB\xBC\x03\x02\x02\x02\xBC\xBD\x03\x02\x02\x02\xBD" +
		"\xBE\x07/\x02\x02\xBE\x1D\x03\x02\x02\x02\xBF\xC1\x05*\x16\x02\xC0\xBF" +
		"\x03\x02\x02\x02\xC0\xC1\x03\x02\x02\x02\xC1\xC2\x03\x02\x02\x02\xC2\xC3" +
		"\x07/\x02\x02\xC3\x1F\x03\x02\x02\x02\xC4\xC5\t\x03\x02\x02\xC5\xC7\x07" +
		")\x02\x02\xC6\xC8\x05@!\x02\xC7\xC6\x03\x02\x02\x02\xC7\xC8\x03\x02\x02" +
		"\x02\xC8\xC9\x03\x02\x02\x02\xC9\xCA\x07*\x02\x02\xCA\xCB\x07/\x02\x02" +
		"\xCB!\x03\x02\x02\x02\xCC\xCD\x07\b\x02\x02\xCD\xCE\x07)\x02\x02\xCE\xCF" +
		"\x05*\x16\x02\xCF\xD0\x07*\x02\x02\xD0\xD3\x05\x1A\x0E\x02\xD1\xD2\x07" +
		"\t\x02\x02\xD2\xD4\x05\x1A\x0E\x02\xD3\xD1\x03\x02\x02\x02\xD3\xD4\x03" +
		"\x02\x02\x02\xD4\xE6\x03\x02\x02\x02\xD5\xD6\x07\n\x02\x02\xD6\xD7\x07" +
		")\x02\x02\xD7\xD8\x05*\x16\x02\xD8\xD9\x07*\x02\x02\xD9\xDD\x07+\x02\x02" +
		"\xDA\xDC\x05$\x13\x02\xDB\xDA\x03\x02\x02\x02\xDC\xDF\x03\x02\x02\x02" +
		"\xDD\xDB\x03\x02\x02\x02\xDD\xDE\x03\x02\x02\x02\xDE\xE1\x03\x02\x02\x02" +
		"\xDF\xDD\x03\x02\x02\x02\xE0\xE2\x05&\x14\x02\xE1\xE0\x03\x02\x02\x02" +
		"\xE1\xE2\x03\x02\x02\x02\xE2\xE3\x03\x02\x02\x02\xE3\xE4\x07,\x02\x02" +
		"\xE4\xE6\x03\x02\x02\x02\xE5\xCC\x03\x02\x02\x02\xE5\xD5\x03\x02\x02\x02" +
		"\xE6#\x03\x02\x02\x02\xE7\xE8\x07\v\x02\x02\xE8\xE9\x05B\"\x02\xE9\xED" +
		"\x071\x02\x02\xEA\xEC\x05\x1A\x0E\x02\xEB\xEA\x03\x02\x02\x02\xEC\xEF" +
		"\x03\x02\x02\x02\xED\xEB\x03\x02\x02\x02\xED\xEE\x03\x02\x02\x02\xEE%" +
		"\x03\x02\x02\x02\xEF\xED\x03\x02\x02\x02\xF0\xF1\x07\f\x02\x02\xF1\xF5" +
		"\x071\x02\x02\xF2\xF4\x05\x1A\x0E\x02\xF3\xF2\x03\x02\x02\x02\xF4\xF7" +
		"\x03\x02\x02\x02\xF5\xF3\x03\x02\x02\x02\xF5\xF6\x03\x02\x02\x02\xF6\'" +
		"\x03\x02\x02\x02\xF7\xF5\x03\x02\x02\x02\xF8\xF9\x07\x0E\x02\x02\xF9\xFA" +
		"\x07)\x02\x02\xFA\xFB\x05*\x16\x02\xFB\xFC\x07*\x02\x02\xFC\xFD\x05\x1A" +
		"\x0E\x02\xFD\u0111\x03\x02\x02\x02\xFE\xFF\x07\x0F\x02\x02\xFF\u0100\x05" +
		"\x1A\x0E\x02\u0100\u0101\x07\x0E\x02\x02\u0101\u0102\x07)\x02\x02\u0102" +
		"\u0103\x05*\x16\x02\u0103\u0104\x07*\x02\x02\u0104\u0105\x07/\x02\x02" +
		"\u0105\u0111\x03\x02\x02\x02\u0106\u0107\x07\r\x02\x02\u0107\u0108\x07" +
		")\x02\x02\u0108\u0109\x05\x1E\x10\x02\u0109\u010B\x05\x1E\x10\x02\u010A" +
		"\u010C\x05*\x16\x02\u010B\u010A\x03\x02\x02\x02\u010B\u010C\x03\x02\x02" +
		"\x02\u010C\u010D\x03\x02\x02\x02\u010D\u010E\x07*\x02\x02\u010E\u010F" +
		"\x05\x1A\x0E\x02\u010F\u0111\x03\x02\x02\x02\u0110\xF8\x03\x02\x02\x02" +
		"\u0110\xFE\x03\x02\x02\x02\u0110\u0106\x03\x02\x02\x02\u0111)\x03\x02" +
		"\x02\x02\u0112\u0113\x05,\x17\x02\u0113+\x03\x02\x02\x02\u0114\u011A\x05" +
		".\x18\x02\u0115\u0116\x05:\x1E\x02\u0116\u0117\x07\x19\x02\x02\u0117\u0118" +
		"\x05,\x17\x02\u0118\u011A\x03\x02\x02\x02\u0119\u0114\x03\x02\x02\x02" +
		"\u0119\u0115\x03\x02\x02\x02\u011A-\x03\x02\x02\x02\u011B\u0120\x050\x19" +
		"\x02\u011C\u011D\x07&\x02\x02\u011D\u011F\x050\x19\x02\u011E\u011C\x03" +
		"\x02\x02\x02\u011F\u0122\x03\x02\x02\x02\u0120\u011E\x03\x02\x02\x02\u0120" +
		"\u0121\x03\x02\x02\x02\u0121/\x03\x02\x02\x02\u0122\u0120\x03\x02\x02" +
		"\x02\u0123\u0128\x052\x1A\x02\u0124\u0125\x07%\x02\x02\u0125\u0127\x05" +
		"2\x1A\x02\u0126\u0124\x03\x02\x02\x02\u0127\u012A\x03\x02\x02\x02\u0128" +
		"\u0126\x03\x02\x02\x02\u0128\u0129\x03\x02\x02\x02\u01291\x03\x02\x02" +
		"\x02\u012A\u0128\x03\x02\x02\x02\u012B\u0130\x054\x1B\x02\u012C\u012D" +
		"\t\x04\x02\x02\u012D\u012F\x054\x1B\x02\u012E\u012C\x03\x02\x02\x02\u012F" +
		"\u0132\x03\x02\x02\x02\u0130\u012E\x03\x02\x02\x02\u0130\u0131\x03\x02" +
		"\x02\x02\u01313\x03\x02\x02\x02\u0132\u0130\x03\x02\x02\x02\u0133\u0138" +
		"\x056\x1C\x02\u0134\u0135\t\x05\x02\x02\u0135\u0137\x056\x1C\x02\u0136" +
		"\u0134\x03\x02\x02\x02\u0137\u013A\x03\x02\x02\x02\u0138\u0136\x03\x02" +
		"\x02\x02\u0138\u0139\x03\x02\x02\x02\u01395\x03\x02\x02\x02\u013A\u0138" +
		"\x03\x02\x02\x02\u013B\u0140\x058\x1D\x02\u013C\u013D\t\x06\x02\x02\u013D" +
		"\u013F\x058\x1D\x02\u013E\u013C\x03\x02\x02\x02\u013F\u0142\x03\x02\x02" +
		"\x02\u0140\u013E\x03\x02\x02\x02\u0140\u0141\x03\x02\x02\x02\u01417\x03" +
		"\x02\x02\x02\u0142\u0140\x03\x02\x02\x02\u0143\u0148\x05:\x1E\x02\u0144" +
		"\u0145\t\x07\x02\x02\u0145\u0147\x05:\x1E\x02\u0146\u0144\x03\x02\x02" +
		"\x02\u0147\u014A\x03\x02\x02\x02\u0148\u0146\x03\x02\x02\x02\u0148\u0149" +
		"\x03\x02\x02\x02\u01499\x03\x02\x02\x02\u014A\u0148\x03\x02\x02\x02\u014B" +
		"\u014F\x05<\x1F\x02\u014C\u014D\t\b\x02\x02\u014D\u014F\x05:\x1E\x02\u014E" +
		"\u014B\x03\x02\x02\x02\u014E\u014C\x03\x02\x02\x02\u014F;\x03\x02\x02" +
		"\x02\u0150\u015E\x05> \x02\u0151\u0152\x07(\x02\x02\u0152\u015D\x072\x02" +
		"\x02\u0153\u0155\x07)\x02\x02\u0154\u0156\x05@!\x02\u0155\u0154\x03\x02" +
		"\x02\x02\u0155\u0156\x03\x02\x02\x02\u0156\u0157\x03\x02\x02\x02\u0157" +
		"\u015D\x07*\x02\x02\u0158\u0159\x07-\x02\x02\u0159\u015A\x05*\x16\x02" +
		"\u015A\u015B\x07.\x02\x02\u015B\u015D\x03\x02\x02\x02\u015C\u0151\x03" +
		"\x02\x02\x02\u015C\u0153\x03\x02\x02\x02\u015C\u0158\x03\x02\x02\x02\u015D" +
		"\u0160\x03\x02\x02\x02\u015E\u015C\x03\x02\x02\x02\u015E\u015F\x03\x02" +
		"\x02\x02\u015F=\x03\x02\x02\x02\u0160\u015E\x03\x02\x02\x02\u0161\u0169" +
		"\x072\x02\x02\u0162\u0169\x05D#\x02\u0163\u0169\x076\x02\x02\u0164\u0165" +
		"\x07)\x02\x02\u0165\u0166\x05*\x16\x02\u0166\u0167\x07*\x02\x02\u0167" +
		"\u0169\x03\x02\x02\x02\u0168\u0161\x03\x02\x02\x02\u0168\u0162\x03\x02" +
		"\x02\x02\u0168\u0163\x03\x02\x02\x02\u0168\u0164\x03\x02\x02\x02\u0169" +
		"?\x03\x02\x02\x02\u016A\u016F\x05*\x16\x02\u016B\u016C\x070\x02\x02\u016C" +
		"\u016E\x05*\x16\x02\u016D\u016B\x03\x02\x02\x02\u016E\u0171\x03\x02\x02" +
		"\x02\u016F\u016D\x03\x02\x02\x02\u016F\u0170\x03\x02\x02\x02\u0170A\x03" +
		"\x02\x02\x02\u0171\u016F\x03\x02\x02\x02\u0172\u0173\x05*\x16\x02\u0173" +
		"C\x03\x02\x02\x02\u0174\u0175\t\t\x02\x02\u0175E\x03\x02\x02\x02+IPW[" +
		"`jqv}\x84\x8C\x91\x96\x9D\xA1\xA9\xB7\xBB\xC0\xC7\xD3\xDD\xE1\xE5\xED" +
		"\xF5\u010B\u0110\u0119\u0120\u0128\u0130\u0138\u0140\u0148\u014E\u0155" +
		"\u015C\u015E\u0168\u016F";
	public static __ATN: ATN;
	public static get _ATN(): ATN {
		if (!TrabalhoCompiladoresParser.__ATN) {
			TrabalhoCompiladoresParser.__ATN = new ATNDeserializer().deserialize(Utils.toCharArray(TrabalhoCompiladoresParser._serializedATN));
		}

		return TrabalhoCompiladoresParser.__ATN;
	}

}

export class ProgramContext extends ParserRuleContext {
	public EOF(): TerminalNode { return this.getToken(TrabalhoCompiladoresParser.EOF, 0); }
	public toplevelDeclaration(): ToplevelDeclarationContext[];
	public toplevelDeclaration(i: number): ToplevelDeclarationContext;
	public toplevelDeclaration(i?: number): ToplevelDeclarationContext | ToplevelDeclarationContext[] {
		if (i === undefined) {
			return this.getRuleContexts(ToplevelDeclarationContext);
		} else {
			return this.getRuleContext(i, ToplevelDeclarationContext);
		}
	}
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return TrabalhoCompiladoresParser.RULE_program; }
	// @Override
	public enterRule(listener: TrabalhoCompiladoresListener): void {
		if (listener.enterProgram) {
			listener.enterProgram(this);
		}
	}
	// @Override
	public exitRule(listener: TrabalhoCompiladoresListener): void {
		if (listener.exitProgram) {
			listener.exitProgram(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TrabalhoCompiladoresVisitor<Result>): Result {
		if (visitor.visitProgram) {
			return visitor.visitProgram(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class ToplevelDeclarationContext extends ParserRuleContext {
	public directive(): DirectiveContext | undefined {
		return this.tryGetRuleContext(0, DirectiveContext);
	}
	public functionDefinition(): FunctionDefinitionContext | undefined {
		return this.tryGetRuleContext(0, FunctionDefinitionContext);
	}
	public declaration(): DeclarationContext | undefined {
		return this.tryGetRuleContext(0, DeclarationContext);
	}
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return TrabalhoCompiladoresParser.RULE_toplevelDeclaration; }
	// @Override
	public enterRule(listener: TrabalhoCompiladoresListener): void {
		if (listener.enterToplevelDeclaration) {
			listener.enterToplevelDeclaration(this);
		}
	}
	// @Override
	public exitRule(listener: TrabalhoCompiladoresListener): void {
		if (listener.exitToplevelDeclaration) {
			listener.exitToplevelDeclaration(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TrabalhoCompiladoresVisitor<Result>): Result {
		if (visitor.visitToplevelDeclaration) {
			return visitor.visitToplevelDeclaration(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class DirectiveContext extends ParserRuleContext {
	public INCLUDE(): TerminalNode | undefined { return this.tryGetToken(TrabalhoCompiladoresParser.INCLUDE, 0); }
	public STRING_LITERAL(): TerminalNode | undefined { return this.tryGetToken(TrabalhoCompiladoresParser.STRING_LITERAL, 0); }
	public DEFINE(): TerminalNode | undefined { return this.tryGetToken(TrabalhoCompiladoresParser.DEFINE, 0); }
	public ID(): TerminalNode | undefined { return this.tryGetToken(TrabalhoCompiladoresParser.ID, 0); }
	public expression(): ExpressionContext | undefined {
		return this.tryGetRuleContext(0, ExpressionContext);
	}
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return TrabalhoCompiladoresParser.RULE_directive; }
	// @Override
	public enterRule(listener: TrabalhoCompiladoresListener): void {
		if (listener.enterDirective) {
			listener.enterDirective(this);
		}
	}
	// @Override
	public exitRule(listener: TrabalhoCompiladoresListener): void {
		if (listener.exitDirective) {
			listener.exitDirective(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TrabalhoCompiladoresVisitor<Result>): Result {
		if (visitor.visitDirective) {
			return visitor.visitDirective(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class FunctionDefinitionContext extends ParserRuleContext {
	public ID(): TerminalNode { return this.getToken(TrabalhoCompiladoresParser.ID, 0); }
	public LPAREN(): TerminalNode { return this.getToken(TrabalhoCompiladoresParser.LPAREN, 0); }
	public RPAREN(): TerminalNode { return this.getToken(TrabalhoCompiladoresParser.RPAREN, 0); }
	public block(): BlockContext {
		return this.getRuleContext(0, BlockContext);
	}
	public type(): TypeContext | undefined {
		return this.tryGetRuleContext(0, TypeContext);
	}
	public VOID(): TerminalNode | undefined { return this.tryGetToken(TrabalhoCompiladoresParser.VOID, 0); }
	public parameterList(): ParameterListContext | undefined {
		return this.tryGetRuleContext(0, ParameterListContext);
	}
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return TrabalhoCompiladoresParser.RULE_functionDefinition; }
	// @Override
	public enterRule(listener: TrabalhoCompiladoresListener): void {
		if (listener.enterFunctionDefinition) {
			listener.enterFunctionDefinition(this);
		}
	}
	// @Override
	public exitRule(listener: TrabalhoCompiladoresListener): void {
		if (listener.exitFunctionDefinition) {
			listener.exitFunctionDefinition(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TrabalhoCompiladoresVisitor<Result>): Result {
		if (visitor.visitFunctionDefinition) {
			return visitor.visitFunctionDefinition(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class ParameterListContext extends ParserRuleContext {
	public parameter(): ParameterContext[];
	public parameter(i: number): ParameterContext;
	public parameter(i?: number): ParameterContext | ParameterContext[] {
		if (i === undefined) {
			return this.getRuleContexts(ParameterContext);
		} else {
			return this.getRuleContext(i, ParameterContext);
		}
	}
	public COMMA(): TerminalNode[];
	public COMMA(i: number): TerminalNode;
	public COMMA(i?: number): TerminalNode | TerminalNode[] {
		if (i === undefined) {
			return this.getTokens(TrabalhoCompiladoresParser.COMMA);
		} else {
			return this.getToken(TrabalhoCompiladoresParser.COMMA, i);
		}
	}
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return TrabalhoCompiladoresParser.RULE_parameterList; }
	// @Override
	public enterRule(listener: TrabalhoCompiladoresListener): void {
		if (listener.enterParameterList) {
			listener.enterParameterList(this);
		}
	}
	// @Override
	public exitRule(listener: TrabalhoCompiladoresListener): void {
		if (listener.exitParameterList) {
			listener.exitParameterList(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TrabalhoCompiladoresVisitor<Result>): Result {
		if (visitor.visitParameterList) {
			return visitor.visitParameterList(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class ParameterContext extends ParserRuleContext {
	public type(): TypeContext {
		return this.getRuleContext(0, TypeContext);
	}
	public ID(): TerminalNode { return this.getToken(TrabalhoCompiladoresParser.ID, 0); }
	public LBRACK(): TerminalNode[];
	public LBRACK(i: number): TerminalNode;
	public LBRACK(i?: number): TerminalNode | TerminalNode[] {
		if (i === undefined) {
			return this.getTokens(TrabalhoCompiladoresParser.LBRACK);
		} else {
			return this.getToken(TrabalhoCompiladoresParser.LBRACK, i);
		}
	}
	public RBRACK(): TerminalNode[];
	public RBRACK(i: number): TerminalNode;
	public RBRACK(i?: number): TerminalNode | TerminalNode[] {
		if (i === undefined) {
			return this.getTokens(TrabalhoCompiladoresParser.RBRACK);
		} else {
			return this.getToken(TrabalhoCompiladoresParser.RBRACK, i);
		}
	}
	public expression(): ExpressionContext[];
	public expression(i: number): ExpressionContext;
	public expression(i?: number): ExpressionContext | ExpressionContext[] {
		if (i === undefined) {
			return this.getRuleContexts(ExpressionContext);
		} else {
			return this.getRuleContext(i, ExpressionContext);
		}
	}
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return TrabalhoCompiladoresParser.RULE_parameter; }
	// @Override
	public enterRule(listener: TrabalhoCompiladoresListener): void {
		if (listener.enterParameter) {
			listener.enterParameter(this);
		}
	}
	// @Override
	public exitRule(listener: TrabalhoCompiladoresListener): void {
		if (listener.exitParameter) {
			listener.exitParameter(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TrabalhoCompiladoresVisitor<Result>): Result {
		if (visitor.visitParameter) {
			return visitor.visitParameter(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class BlockContext extends ParserRuleContext {
	public LBRACE(): TerminalNode { return this.getToken(TrabalhoCompiladoresParser.LBRACE, 0); }
	public RBRACE(): TerminalNode { return this.getToken(TrabalhoCompiladoresParser.RBRACE, 0); }
	public statement(): StatementContext[];
	public statement(i: number): StatementContext;
	public statement(i?: number): StatementContext | StatementContext[] {
		if (i === undefined) {
			return this.getRuleContexts(StatementContext);
		} else {
			return this.getRuleContext(i, StatementContext);
		}
	}
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return TrabalhoCompiladoresParser.RULE_block; }
	// @Override
	public enterRule(listener: TrabalhoCompiladoresListener): void {
		if (listener.enterBlock) {
			listener.enterBlock(this);
		}
	}
	// @Override
	public exitRule(listener: TrabalhoCompiladoresListener): void {
		if (listener.exitBlock) {
			listener.exitBlock(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TrabalhoCompiladoresVisitor<Result>): Result {
		if (visitor.visitBlock) {
			return visitor.visitBlock(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class DeclarationContext extends ParserRuleContext {
	public SEMICOLON(): TerminalNode { return this.getToken(TrabalhoCompiladoresParser.SEMICOLON, 0); }
	public variableDeclaration(): VariableDeclarationContext | undefined {
		return this.tryGetRuleContext(0, VariableDeclarationContext);
	}
	public structOrUnionDeclaration(): StructOrUnionDeclarationContext | undefined {
		return this.tryGetRuleContext(0, StructOrUnionDeclarationContext);
	}
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return TrabalhoCompiladoresParser.RULE_declaration; }
	// @Override
	public enterRule(listener: TrabalhoCompiladoresListener): void {
		if (listener.enterDeclaration) {
			listener.enterDeclaration(this);
		}
	}
	// @Override
	public exitRule(listener: TrabalhoCompiladoresListener): void {
		if (listener.exitDeclaration) {
			listener.exitDeclaration(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TrabalhoCompiladoresVisitor<Result>): Result {
		if (visitor.visitDeclaration) {
			return visitor.visitDeclaration(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class VariableDeclarationContext extends ParserRuleContext {
	public type(): TypeContext {
		return this.getRuleContext(0, TypeContext);
	}
	public ID(): TerminalNode { return this.getToken(TrabalhoCompiladoresParser.ID, 0); }
	public LBRACK(): TerminalNode[];
	public LBRACK(i: number): TerminalNode;
	public LBRACK(i?: number): TerminalNode | TerminalNode[] {
		if (i === undefined) {
			return this.getTokens(TrabalhoCompiladoresParser.LBRACK);
		} else {
			return this.getToken(TrabalhoCompiladoresParser.LBRACK, i);
		}
	}
	public RBRACK(): TerminalNode[];
	public RBRACK(i: number): TerminalNode;
	public RBRACK(i?: number): TerminalNode | TerminalNode[] {
		if (i === undefined) {
			return this.getTokens(TrabalhoCompiladoresParser.RBRACK);
		} else {
			return this.getToken(TrabalhoCompiladoresParser.RBRACK, i);
		}
	}
	public ASSIGN(): TerminalNode | undefined { return this.tryGetToken(TrabalhoCompiladoresParser.ASSIGN, 0); }
	public expression(): ExpressionContext[];
	public expression(i: number): ExpressionContext;
	public expression(i?: number): ExpressionContext | ExpressionContext[] {
		if (i === undefined) {
			return this.getRuleContexts(ExpressionContext);
		} else {
			return this.getRuleContext(i, ExpressionContext);
		}
	}
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return TrabalhoCompiladoresParser.RULE_variableDeclaration; }
	// @Override
	public enterRule(listener: TrabalhoCompiladoresListener): void {
		if (listener.enterVariableDeclaration) {
			listener.enterVariableDeclaration(this);
		}
	}
	// @Override
	public exitRule(listener: TrabalhoCompiladoresListener): void {
		if (listener.exitVariableDeclaration) {
			listener.exitVariableDeclaration(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TrabalhoCompiladoresVisitor<Result>): Result {
		if (visitor.visitVariableDeclaration) {
			return visitor.visitVariableDeclaration(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class TypeContext extends ParserRuleContext {
	public INT(): TerminalNode | undefined { return this.tryGetToken(TrabalhoCompiladoresParser.INT, 0); }
	public FLOAT(): TerminalNode | undefined { return this.tryGetToken(TrabalhoCompiladoresParser.FLOAT, 0); }
	public CHAR(): TerminalNode | undefined { return this.tryGetToken(TrabalhoCompiladoresParser.CHAR, 0); }
	public STRING(): TerminalNode | undefined { return this.tryGetToken(TrabalhoCompiladoresParser.STRING, 0); }
	public structOrUnionType(): StructOrUnionTypeContext | undefined {
		return this.tryGetRuleContext(0, StructOrUnionTypeContext);
	}
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return TrabalhoCompiladoresParser.RULE_type; }
	// @Override
	public enterRule(listener: TrabalhoCompiladoresListener): void {
		if (listener.enterType) {
			listener.enterType(this);
		}
	}
	// @Override
	public exitRule(listener: TrabalhoCompiladoresListener): void {
		if (listener.exitType) {
			listener.exitType(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TrabalhoCompiladoresVisitor<Result>): Result {
		if (visitor.visitType) {
			return visitor.visitType(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class StructOrUnionDeclarationContext extends ParserRuleContext {
	public LBRACE(): TerminalNode { return this.getToken(TrabalhoCompiladoresParser.LBRACE, 0); }
	public RBRACE(): TerminalNode { return this.getToken(TrabalhoCompiladoresParser.RBRACE, 0); }
	public STRUCT(): TerminalNode | undefined { return this.tryGetToken(TrabalhoCompiladoresParser.STRUCT, 0); }
	public UNION(): TerminalNode | undefined { return this.tryGetToken(TrabalhoCompiladoresParser.UNION, 0); }
	public ID(): TerminalNode | undefined { return this.tryGetToken(TrabalhoCompiladoresParser.ID, 0); }
	public variableDeclaration(): VariableDeclarationContext[];
	public variableDeclaration(i: number): VariableDeclarationContext;
	public variableDeclaration(i?: number): VariableDeclarationContext | VariableDeclarationContext[] {
		if (i === undefined) {
			return this.getRuleContexts(VariableDeclarationContext);
		} else {
			return this.getRuleContext(i, VariableDeclarationContext);
		}
	}
	public SEMICOLON(): TerminalNode[];
	public SEMICOLON(i: number): TerminalNode;
	public SEMICOLON(i?: number): TerminalNode | TerminalNode[] {
		if (i === undefined) {
			return this.getTokens(TrabalhoCompiladoresParser.SEMICOLON);
		} else {
			return this.getToken(TrabalhoCompiladoresParser.SEMICOLON, i);
		}
	}
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return TrabalhoCompiladoresParser.RULE_structOrUnionDeclaration; }
	// @Override
	public enterRule(listener: TrabalhoCompiladoresListener): void {
		if (listener.enterStructOrUnionDeclaration) {
			listener.enterStructOrUnionDeclaration(this);
		}
	}
	// @Override
	public exitRule(listener: TrabalhoCompiladoresListener): void {
		if (listener.exitStructOrUnionDeclaration) {
			listener.exitStructOrUnionDeclaration(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TrabalhoCompiladoresVisitor<Result>): Result {
		if (visitor.visitStructOrUnionDeclaration) {
			return visitor.visitStructOrUnionDeclaration(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class StructOrUnionTypeContext extends ParserRuleContext {
	public ID(): TerminalNode { return this.getToken(TrabalhoCompiladoresParser.ID, 0); }
	public STRUCT(): TerminalNode | undefined { return this.tryGetToken(TrabalhoCompiladoresParser.STRUCT, 0); }
	public UNION(): TerminalNode | undefined { return this.tryGetToken(TrabalhoCompiladoresParser.UNION, 0); }
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return TrabalhoCompiladoresParser.RULE_structOrUnionType; }
	// @Override
	public enterRule(listener: TrabalhoCompiladoresListener): void {
		if (listener.enterStructOrUnionType) {
			listener.enterStructOrUnionType(this);
		}
	}
	// @Override
	public exitRule(listener: TrabalhoCompiladoresListener): void {
		if (listener.exitStructOrUnionType) {
			listener.exitStructOrUnionType(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TrabalhoCompiladoresVisitor<Result>): Result {
		if (visitor.visitStructOrUnionType) {
			return visitor.visitStructOrUnionType(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class StatementContext extends ParserRuleContext {
	public block(): BlockContext | undefined {
		return this.tryGetRuleContext(0, BlockContext);
	}
	public declaration(): DeclarationContext | undefined {
		return this.tryGetRuleContext(0, DeclarationContext);
	}
	public expressionStatement(): ExpressionStatementContext | undefined {
		return this.tryGetRuleContext(0, ExpressionStatementContext);
	}
	public selectionStatement(): SelectionStatementContext | undefined {
		return this.tryGetRuleContext(0, SelectionStatementContext);
	}
	public iterationStatement(): IterationStatementContext | undefined {
		return this.tryGetRuleContext(0, IterationStatementContext);
	}
	public ioStatement(): IoStatementContext | undefined {
		return this.tryGetRuleContext(0, IoStatementContext);
	}
	public jumpStatement(): JumpStatementContext | undefined {
		return this.tryGetRuleContext(0, JumpStatementContext);
	}
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return TrabalhoCompiladoresParser.RULE_statement; }
	// @Override
	public enterRule(listener: TrabalhoCompiladoresListener): void {
		if (listener.enterStatement) {
			listener.enterStatement(this);
		}
	}
	// @Override
	public exitRule(listener: TrabalhoCompiladoresListener): void {
		if (listener.exitStatement) {
			listener.exitStatement(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TrabalhoCompiladoresVisitor<Result>): Result {
		if (visitor.visitStatement) {
			return visitor.visitStatement(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class JumpStatementContext extends ParserRuleContext {
	public RETURN(): TerminalNode { return this.getToken(TrabalhoCompiladoresParser.RETURN, 0); }
	public SEMICOLON(): TerminalNode { return this.getToken(TrabalhoCompiladoresParser.SEMICOLON, 0); }
	public expression(): ExpressionContext | undefined {
		return this.tryGetRuleContext(0, ExpressionContext);
	}
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return TrabalhoCompiladoresParser.RULE_jumpStatement; }
	// @Override
	public enterRule(listener: TrabalhoCompiladoresListener): void {
		if (listener.enterJumpStatement) {
			listener.enterJumpStatement(this);
		}
	}
	// @Override
	public exitRule(listener: TrabalhoCompiladoresListener): void {
		if (listener.exitJumpStatement) {
			listener.exitJumpStatement(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TrabalhoCompiladoresVisitor<Result>): Result {
		if (visitor.visitJumpStatement) {
			return visitor.visitJumpStatement(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class ExpressionStatementContext extends ParserRuleContext {
	public SEMICOLON(): TerminalNode { return this.getToken(TrabalhoCompiladoresParser.SEMICOLON, 0); }
	public expression(): ExpressionContext | undefined {
		return this.tryGetRuleContext(0, ExpressionContext);
	}
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return TrabalhoCompiladoresParser.RULE_expressionStatement; }
	// @Override
	public enterRule(listener: TrabalhoCompiladoresListener): void {
		if (listener.enterExpressionStatement) {
			listener.enterExpressionStatement(this);
		}
	}
	// @Override
	public exitRule(listener: TrabalhoCompiladoresListener): void {
		if (listener.exitExpressionStatement) {
			listener.exitExpressionStatement(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TrabalhoCompiladoresVisitor<Result>): Result {
		if (visitor.visitExpressionStatement) {
			return visitor.visitExpressionStatement(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class IoStatementContext extends ParserRuleContext {
	public LPAREN(): TerminalNode { return this.getToken(TrabalhoCompiladoresParser.LPAREN, 0); }
	public RPAREN(): TerminalNode { return this.getToken(TrabalhoCompiladoresParser.RPAREN, 0); }
	public SEMICOLON(): TerminalNode { return this.getToken(TrabalhoCompiladoresParser.SEMICOLON, 0); }
	public PRINTF(): TerminalNode | undefined { return this.tryGetToken(TrabalhoCompiladoresParser.PRINTF, 0); }
	public SCANF(): TerminalNode | undefined { return this.tryGetToken(TrabalhoCompiladoresParser.SCANF, 0); }
	public GETS(): TerminalNode | undefined { return this.tryGetToken(TrabalhoCompiladoresParser.GETS, 0); }
	public PUTS(): TerminalNode | undefined { return this.tryGetToken(TrabalhoCompiladoresParser.PUTS, 0); }
	public expressionList(): ExpressionListContext | undefined {
		return this.tryGetRuleContext(0, ExpressionListContext);
	}
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return TrabalhoCompiladoresParser.RULE_ioStatement; }
	// @Override
	public enterRule(listener: TrabalhoCompiladoresListener): void {
		if (listener.enterIoStatement) {
			listener.enterIoStatement(this);
		}
	}
	// @Override
	public exitRule(listener: TrabalhoCompiladoresListener): void {
		if (listener.exitIoStatement) {
			listener.exitIoStatement(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TrabalhoCompiladoresVisitor<Result>): Result {
		if (visitor.visitIoStatement) {
			return visitor.visitIoStatement(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class SelectionStatementContext extends ParserRuleContext {
	public IF(): TerminalNode | undefined { return this.tryGetToken(TrabalhoCompiladoresParser.IF, 0); }
	public LPAREN(): TerminalNode { return this.getToken(TrabalhoCompiladoresParser.LPAREN, 0); }
	public expression(): ExpressionContext {
		return this.getRuleContext(0, ExpressionContext);
	}
	public RPAREN(): TerminalNode { return this.getToken(TrabalhoCompiladoresParser.RPAREN, 0); }
	public statement(): StatementContext[];
	public statement(i: number): StatementContext;
	public statement(i?: number): StatementContext | StatementContext[] {
		if (i === undefined) {
			return this.getRuleContexts(StatementContext);
		} else {
			return this.getRuleContext(i, StatementContext);
		}
	}
	public ELSE(): TerminalNode | undefined { return this.tryGetToken(TrabalhoCompiladoresParser.ELSE, 0); }
	public SWITCH(): TerminalNode | undefined { return this.tryGetToken(TrabalhoCompiladoresParser.SWITCH, 0); }
	public LBRACE(): TerminalNode | undefined { return this.tryGetToken(TrabalhoCompiladoresParser.LBRACE, 0); }
	public RBRACE(): TerminalNode | undefined { return this.tryGetToken(TrabalhoCompiladoresParser.RBRACE, 0); }
	public caseStatement(): CaseStatementContext[];
	public caseStatement(i: number): CaseStatementContext;
	public caseStatement(i?: number): CaseStatementContext | CaseStatementContext[] {
		if (i === undefined) {
			return this.getRuleContexts(CaseStatementContext);
		} else {
			return this.getRuleContext(i, CaseStatementContext);
		}
	}
	public defaultStatement(): DefaultStatementContext | undefined {
		return this.tryGetRuleContext(0, DefaultStatementContext);
	}
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return TrabalhoCompiladoresParser.RULE_selectionStatement; }
	// @Override
	public enterRule(listener: TrabalhoCompiladoresListener): void {
		if (listener.enterSelectionStatement) {
			listener.enterSelectionStatement(this);
		}
	}
	// @Override
	public exitRule(listener: TrabalhoCompiladoresListener): void {
		if (listener.exitSelectionStatement) {
			listener.exitSelectionStatement(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TrabalhoCompiladoresVisitor<Result>): Result {
		if (visitor.visitSelectionStatement) {
			return visitor.visitSelectionStatement(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class CaseStatementContext extends ParserRuleContext {
	public CASE(): TerminalNode { return this.getToken(TrabalhoCompiladoresParser.CASE, 0); }
	public constantExpression(): ConstantExpressionContext {
		return this.getRuleContext(0, ConstantExpressionContext);
	}
	public COLON(): TerminalNode { return this.getToken(TrabalhoCompiladoresParser.COLON, 0); }
	public statement(): StatementContext[];
	public statement(i: number): StatementContext;
	public statement(i?: number): StatementContext | StatementContext[] {
		if (i === undefined) {
			return this.getRuleContexts(StatementContext);
		} else {
			return this.getRuleContext(i, StatementContext);
		}
	}
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return TrabalhoCompiladoresParser.RULE_caseStatement; }
	// @Override
	public enterRule(listener: TrabalhoCompiladoresListener): void {
		if (listener.enterCaseStatement) {
			listener.enterCaseStatement(this);
		}
	}
	// @Override
	public exitRule(listener: TrabalhoCompiladoresListener): void {
		if (listener.exitCaseStatement) {
			listener.exitCaseStatement(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TrabalhoCompiladoresVisitor<Result>): Result {
		if (visitor.visitCaseStatement) {
			return visitor.visitCaseStatement(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class DefaultStatementContext extends ParserRuleContext {
	public DEFAULT(): TerminalNode { return this.getToken(TrabalhoCompiladoresParser.DEFAULT, 0); }
	public COLON(): TerminalNode { return this.getToken(TrabalhoCompiladoresParser.COLON, 0); }
	public statement(): StatementContext[];
	public statement(i: number): StatementContext;
	public statement(i?: number): StatementContext | StatementContext[] {
		if (i === undefined) {
			return this.getRuleContexts(StatementContext);
		} else {
			return this.getRuleContext(i, StatementContext);
		}
	}
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return TrabalhoCompiladoresParser.RULE_defaultStatement; }
	// @Override
	public enterRule(listener: TrabalhoCompiladoresListener): void {
		if (listener.enterDefaultStatement) {
			listener.enterDefaultStatement(this);
		}
	}
	// @Override
	public exitRule(listener: TrabalhoCompiladoresListener): void {
		if (listener.exitDefaultStatement) {
			listener.exitDefaultStatement(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TrabalhoCompiladoresVisitor<Result>): Result {
		if (visitor.visitDefaultStatement) {
			return visitor.visitDefaultStatement(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class IterationStatementContext extends ParserRuleContext {
	public WHILE(): TerminalNode | undefined { return this.tryGetToken(TrabalhoCompiladoresParser.WHILE, 0); }
	public LPAREN(): TerminalNode { return this.getToken(TrabalhoCompiladoresParser.LPAREN, 0); }
	public expression(): ExpressionContext | undefined {
		return this.tryGetRuleContext(0, ExpressionContext);
	}
	public RPAREN(): TerminalNode { return this.getToken(TrabalhoCompiladoresParser.RPAREN, 0); }
	public statement(): StatementContext {
		return this.getRuleContext(0, StatementContext);
	}
	public DO(): TerminalNode | undefined { return this.tryGetToken(TrabalhoCompiladoresParser.DO, 0); }
	public SEMICOLON(): TerminalNode | undefined { return this.tryGetToken(TrabalhoCompiladoresParser.SEMICOLON, 0); }
	public FOR(): TerminalNode | undefined { return this.tryGetToken(TrabalhoCompiladoresParser.FOR, 0); }
	public expressionStatement(): ExpressionStatementContext[];
	public expressionStatement(i: number): ExpressionStatementContext;
	public expressionStatement(i?: number): ExpressionStatementContext | ExpressionStatementContext[] {
		if (i === undefined) {
			return this.getRuleContexts(ExpressionStatementContext);
		} else {
			return this.getRuleContext(i, ExpressionStatementContext);
		}
	}
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return TrabalhoCompiladoresParser.RULE_iterationStatement; }
	// @Override
	public enterRule(listener: TrabalhoCompiladoresListener): void {
		if (listener.enterIterationStatement) {
			listener.enterIterationStatement(this);
		}
	}
	// @Override
	public exitRule(listener: TrabalhoCompiladoresListener): void {
		if (listener.exitIterationStatement) {
			listener.exitIterationStatement(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TrabalhoCompiladoresVisitor<Result>): Result {
		if (visitor.visitIterationStatement) {
			return visitor.visitIterationStatement(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class ExpressionContext extends ParserRuleContext {
	public assignmentExpression(): AssignmentExpressionContext {
		return this.getRuleContext(0, AssignmentExpressionContext);
	}
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return TrabalhoCompiladoresParser.RULE_expression; }
	// @Override
	public enterRule(listener: TrabalhoCompiladoresListener): void {
		if (listener.enterExpression) {
			listener.enterExpression(this);
		}
	}
	// @Override
	public exitRule(listener: TrabalhoCompiladoresListener): void {
		if (listener.exitExpression) {
			listener.exitExpression(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TrabalhoCompiladoresVisitor<Result>): Result {
		if (visitor.visitExpression) {
			return visitor.visitExpression(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class AssignmentExpressionContext extends ParserRuleContext {
	public logicalOrExpression(): LogicalOrExpressionContext | undefined {
		return this.tryGetRuleContext(0, LogicalOrExpressionContext);
	}
	public unaryExpression(): UnaryExpressionContext | undefined {
		return this.tryGetRuleContext(0, UnaryExpressionContext);
	}
	public assignmentExpression(): AssignmentExpressionContext | undefined {
		return this.tryGetRuleContext(0, AssignmentExpressionContext);
	}
	public ASSIGN(): TerminalNode | undefined { return this.tryGetToken(TrabalhoCompiladoresParser.ASSIGN, 0); }
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return TrabalhoCompiladoresParser.RULE_assignmentExpression; }
	// @Override
	public enterRule(listener: TrabalhoCompiladoresListener): void {
		if (listener.enterAssignmentExpression) {
			listener.enterAssignmentExpression(this);
		}
	}
	// @Override
	public exitRule(listener: TrabalhoCompiladoresListener): void {
		if (listener.exitAssignmentExpression) {
			listener.exitAssignmentExpression(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TrabalhoCompiladoresVisitor<Result>): Result {
		if (visitor.visitAssignmentExpression) {
			return visitor.visitAssignmentExpression(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class LogicalOrExpressionContext extends ParserRuleContext {
	public logicalAndExpression(): LogicalAndExpressionContext[];
	public logicalAndExpression(i: number): LogicalAndExpressionContext;
	public logicalAndExpression(i?: number): LogicalAndExpressionContext | LogicalAndExpressionContext[] {
		if (i === undefined) {
			return this.getRuleContexts(LogicalAndExpressionContext);
		} else {
			return this.getRuleContext(i, LogicalAndExpressionContext);
		}
	}
	public LOGICAL_OR(): TerminalNode[];
	public LOGICAL_OR(i: number): TerminalNode;
	public LOGICAL_OR(i?: number): TerminalNode | TerminalNode[] {
		if (i === undefined) {
			return this.getTokens(TrabalhoCompiladoresParser.LOGICAL_OR);
		} else {
			return this.getToken(TrabalhoCompiladoresParser.LOGICAL_OR, i);
		}
	}
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return TrabalhoCompiladoresParser.RULE_logicalOrExpression; }
	// @Override
	public enterRule(listener: TrabalhoCompiladoresListener): void {
		if (listener.enterLogicalOrExpression) {
			listener.enterLogicalOrExpression(this);
		}
	}
	// @Override
	public exitRule(listener: TrabalhoCompiladoresListener): void {
		if (listener.exitLogicalOrExpression) {
			listener.exitLogicalOrExpression(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TrabalhoCompiladoresVisitor<Result>): Result {
		if (visitor.visitLogicalOrExpression) {
			return visitor.visitLogicalOrExpression(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class LogicalAndExpressionContext extends ParserRuleContext {
	public equalityExpression(): EqualityExpressionContext[];
	public equalityExpression(i: number): EqualityExpressionContext;
	public equalityExpression(i?: number): EqualityExpressionContext | EqualityExpressionContext[] {
		if (i === undefined) {
			return this.getRuleContexts(EqualityExpressionContext);
		} else {
			return this.getRuleContext(i, EqualityExpressionContext);
		}
	}
	public LOGICAL_AND(): TerminalNode[];
	public LOGICAL_AND(i: number): TerminalNode;
	public LOGICAL_AND(i?: number): TerminalNode | TerminalNode[] {
		if (i === undefined) {
			return this.getTokens(TrabalhoCompiladoresParser.LOGICAL_AND);
		} else {
			return this.getToken(TrabalhoCompiladoresParser.LOGICAL_AND, i);
		}
	}
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return TrabalhoCompiladoresParser.RULE_logicalAndExpression; }
	// @Override
	public enterRule(listener: TrabalhoCompiladoresListener): void {
		if (listener.enterLogicalAndExpression) {
			listener.enterLogicalAndExpression(this);
		}
	}
	// @Override
	public exitRule(listener: TrabalhoCompiladoresListener): void {
		if (listener.exitLogicalAndExpression) {
			listener.exitLogicalAndExpression(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TrabalhoCompiladoresVisitor<Result>): Result {
		if (visitor.visitLogicalAndExpression) {
			return visitor.visitLogicalAndExpression(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class EqualityExpressionContext extends ParserRuleContext {
	public relationalExpression(): RelationalExpressionContext[];
	public relationalExpression(i: number): RelationalExpressionContext;
	public relationalExpression(i?: number): RelationalExpressionContext | RelationalExpressionContext[] {
		if (i === undefined) {
			return this.getRuleContexts(RelationalExpressionContext);
		} else {
			return this.getRuleContext(i, RelationalExpressionContext);
		}
	}
	public EQUAL(): TerminalNode[];
	public EQUAL(i: number): TerminalNode;
	public EQUAL(i?: number): TerminalNode | TerminalNode[] {
		if (i === undefined) {
			return this.getTokens(TrabalhoCompiladoresParser.EQUAL);
		} else {
			return this.getToken(TrabalhoCompiladoresParser.EQUAL, i);
		}
	}
	public NOT_EQUAL(): TerminalNode[];
	public NOT_EQUAL(i: number): TerminalNode;
	public NOT_EQUAL(i?: number): TerminalNode | TerminalNode[] {
		if (i === undefined) {
			return this.getTokens(TrabalhoCompiladoresParser.NOT_EQUAL);
		} else {
			return this.getToken(TrabalhoCompiladoresParser.NOT_EQUAL, i);
		}
	}
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return TrabalhoCompiladoresParser.RULE_equalityExpression; }
	// @Override
	public enterRule(listener: TrabalhoCompiladoresListener): void {
		if (listener.enterEqualityExpression) {
			listener.enterEqualityExpression(this);
		}
	}
	// @Override
	public exitRule(listener: TrabalhoCompiladoresListener): void {
		if (listener.exitEqualityExpression) {
			listener.exitEqualityExpression(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TrabalhoCompiladoresVisitor<Result>): Result {
		if (visitor.visitEqualityExpression) {
			return visitor.visitEqualityExpression(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class RelationalExpressionContext extends ParserRuleContext {
	public additiveExpression(): AdditiveExpressionContext[];
	public additiveExpression(i: number): AdditiveExpressionContext;
	public additiveExpression(i?: number): AdditiveExpressionContext | AdditiveExpressionContext[] {
		if (i === undefined) {
			return this.getRuleContexts(AdditiveExpressionContext);
		} else {
			return this.getRuleContext(i, AdditiveExpressionContext);
		}
	}
	public LESS(): TerminalNode[];
	public LESS(i: number): TerminalNode;
	public LESS(i?: number): TerminalNode | TerminalNode[] {
		if (i === undefined) {
			return this.getTokens(TrabalhoCompiladoresParser.LESS);
		} else {
			return this.getToken(TrabalhoCompiladoresParser.LESS, i);
		}
	}
	public GREATER(): TerminalNode[];
	public GREATER(i: number): TerminalNode;
	public GREATER(i?: number): TerminalNode | TerminalNode[] {
		if (i === undefined) {
			return this.getTokens(TrabalhoCompiladoresParser.GREATER);
		} else {
			return this.getToken(TrabalhoCompiladoresParser.GREATER, i);
		}
	}
	public LESS_EQUAL(): TerminalNode[];
	public LESS_EQUAL(i: number): TerminalNode;
	public LESS_EQUAL(i?: number): TerminalNode | TerminalNode[] {
		if (i === undefined) {
			return this.getTokens(TrabalhoCompiladoresParser.LESS_EQUAL);
		} else {
			return this.getToken(TrabalhoCompiladoresParser.LESS_EQUAL, i);
		}
	}
	public GREATER_EQUAL(): TerminalNode[];
	public GREATER_EQUAL(i: number): TerminalNode;
	public GREATER_EQUAL(i?: number): TerminalNode | TerminalNode[] {
		if (i === undefined) {
			return this.getTokens(TrabalhoCompiladoresParser.GREATER_EQUAL);
		} else {
			return this.getToken(TrabalhoCompiladoresParser.GREATER_EQUAL, i);
		}
	}
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return TrabalhoCompiladoresParser.RULE_relationalExpression; }
	// @Override
	public enterRule(listener: TrabalhoCompiladoresListener): void {
		if (listener.enterRelationalExpression) {
			listener.enterRelationalExpression(this);
		}
	}
	// @Override
	public exitRule(listener: TrabalhoCompiladoresListener): void {
		if (listener.exitRelationalExpression) {
			listener.exitRelationalExpression(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TrabalhoCompiladoresVisitor<Result>): Result {
		if (visitor.visitRelationalExpression) {
			return visitor.visitRelationalExpression(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class AdditiveExpressionContext extends ParserRuleContext {
	public multiplicativeExpression(): MultiplicativeExpressionContext[];
	public multiplicativeExpression(i: number): MultiplicativeExpressionContext;
	public multiplicativeExpression(i?: number): MultiplicativeExpressionContext | MultiplicativeExpressionContext[] {
		if (i === undefined) {
			return this.getRuleContexts(MultiplicativeExpressionContext);
		} else {
			return this.getRuleContext(i, MultiplicativeExpressionContext);
		}
	}
	public ADD(): TerminalNode[];
	public ADD(i: number): TerminalNode;
	public ADD(i?: number): TerminalNode | TerminalNode[] {
		if (i === undefined) {
			return this.getTokens(TrabalhoCompiladoresParser.ADD);
		} else {
			return this.getToken(TrabalhoCompiladoresParser.ADD, i);
		}
	}
	public SUB(): TerminalNode[];
	public SUB(i: number): TerminalNode;
	public SUB(i?: number): TerminalNode | TerminalNode[] {
		if (i === undefined) {
			return this.getTokens(TrabalhoCompiladoresParser.SUB);
		} else {
			return this.getToken(TrabalhoCompiladoresParser.SUB, i);
		}
	}
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return TrabalhoCompiladoresParser.RULE_additiveExpression; }
	// @Override
	public enterRule(listener: TrabalhoCompiladoresListener): void {
		if (listener.enterAdditiveExpression) {
			listener.enterAdditiveExpression(this);
		}
	}
	// @Override
	public exitRule(listener: TrabalhoCompiladoresListener): void {
		if (listener.exitAdditiveExpression) {
			listener.exitAdditiveExpression(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TrabalhoCompiladoresVisitor<Result>): Result {
		if (visitor.visitAdditiveExpression) {
			return visitor.visitAdditiveExpression(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class MultiplicativeExpressionContext extends ParserRuleContext {
	public unaryExpression(): UnaryExpressionContext[];
	public unaryExpression(i: number): UnaryExpressionContext;
	public unaryExpression(i?: number): UnaryExpressionContext | UnaryExpressionContext[] {
		if (i === undefined) {
			return this.getRuleContexts(UnaryExpressionContext);
		} else {
			return this.getRuleContext(i, UnaryExpressionContext);
		}
	}
	public MUL(): TerminalNode[];
	public MUL(i: number): TerminalNode;
	public MUL(i?: number): TerminalNode | TerminalNode[] {
		if (i === undefined) {
			return this.getTokens(TrabalhoCompiladoresParser.MUL);
		} else {
			return this.getToken(TrabalhoCompiladoresParser.MUL, i);
		}
	}
	public DIV(): TerminalNode[];
	public DIV(i: number): TerminalNode;
	public DIV(i?: number): TerminalNode | TerminalNode[] {
		if (i === undefined) {
			return this.getTokens(TrabalhoCompiladoresParser.DIV);
		} else {
			return this.getToken(TrabalhoCompiladoresParser.DIV, i);
		}
	}
	public MOD(): TerminalNode[];
	public MOD(i: number): TerminalNode;
	public MOD(i?: number): TerminalNode | TerminalNode[] {
		if (i === undefined) {
			return this.getTokens(TrabalhoCompiladoresParser.MOD);
		} else {
			return this.getToken(TrabalhoCompiladoresParser.MOD, i);
		}
	}
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return TrabalhoCompiladoresParser.RULE_multiplicativeExpression; }
	// @Override
	public enterRule(listener: TrabalhoCompiladoresListener): void {
		if (listener.enterMultiplicativeExpression) {
			listener.enterMultiplicativeExpression(this);
		}
	}
	// @Override
	public exitRule(listener: TrabalhoCompiladoresListener): void {
		if (listener.exitMultiplicativeExpression) {
			listener.exitMultiplicativeExpression(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TrabalhoCompiladoresVisitor<Result>): Result {
		if (visitor.visitMultiplicativeExpression) {
			return visitor.visitMultiplicativeExpression(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class UnaryExpressionContext extends ParserRuleContext {
	public postfixExpression(): PostfixExpressionContext | undefined {
		return this.tryGetRuleContext(0, PostfixExpressionContext);
	}
	public unaryExpression(): UnaryExpressionContext | undefined {
		return this.tryGetRuleContext(0, UnaryExpressionContext);
	}
	public ADD(): TerminalNode | undefined { return this.tryGetToken(TrabalhoCompiladoresParser.ADD, 0); }
	public SUB(): TerminalNode | undefined { return this.tryGetToken(TrabalhoCompiladoresParser.SUB, 0); }
	public LOGICAL_NOT(): TerminalNode | undefined { return this.tryGetToken(TrabalhoCompiladoresParser.LOGICAL_NOT, 0); }
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return TrabalhoCompiladoresParser.RULE_unaryExpression; }
	// @Override
	public enterRule(listener: TrabalhoCompiladoresListener): void {
		if (listener.enterUnaryExpression) {
			listener.enterUnaryExpression(this);
		}
	}
	// @Override
	public exitRule(listener: TrabalhoCompiladoresListener): void {
		if (listener.exitUnaryExpression) {
			listener.exitUnaryExpression(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TrabalhoCompiladoresVisitor<Result>): Result {
		if (visitor.visitUnaryExpression) {
			return visitor.visitUnaryExpression(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class PostfixExpressionContext extends ParserRuleContext {
	public primaryExpression(): PrimaryExpressionContext {
		return this.getRuleContext(0, PrimaryExpressionContext);
	}
	public DOT(): TerminalNode[];
	public DOT(i: number): TerminalNode;
	public DOT(i?: number): TerminalNode | TerminalNode[] {
		if (i === undefined) {
			return this.getTokens(TrabalhoCompiladoresParser.DOT);
		} else {
			return this.getToken(TrabalhoCompiladoresParser.DOT, i);
		}
	}
	public ID(): TerminalNode[];
	public ID(i: number): TerminalNode;
	public ID(i?: number): TerminalNode | TerminalNode[] {
		if (i === undefined) {
			return this.getTokens(TrabalhoCompiladoresParser.ID);
		} else {
			return this.getToken(TrabalhoCompiladoresParser.ID, i);
		}
	}
	public LPAREN(): TerminalNode[];
	public LPAREN(i: number): TerminalNode;
	public LPAREN(i?: number): TerminalNode | TerminalNode[] {
		if (i === undefined) {
			return this.getTokens(TrabalhoCompiladoresParser.LPAREN);
		} else {
			return this.getToken(TrabalhoCompiladoresParser.LPAREN, i);
		}
	}
	public RPAREN(): TerminalNode[];
	public RPAREN(i: number): TerminalNode;
	public RPAREN(i?: number): TerminalNode | TerminalNode[] {
		if (i === undefined) {
			return this.getTokens(TrabalhoCompiladoresParser.RPAREN);
		} else {
			return this.getToken(TrabalhoCompiladoresParser.RPAREN, i);
		}
	}
	public LBRACK(): TerminalNode[];
	public LBRACK(i: number): TerminalNode;
	public LBRACK(i?: number): TerminalNode | TerminalNode[] {
		if (i === undefined) {
			return this.getTokens(TrabalhoCompiladoresParser.LBRACK);
		} else {
			return this.getToken(TrabalhoCompiladoresParser.LBRACK, i);
		}
	}
	public expression(): ExpressionContext[];
	public expression(i: number): ExpressionContext;
	public expression(i?: number): ExpressionContext | ExpressionContext[] {
		if (i === undefined) {
			return this.getRuleContexts(ExpressionContext);
		} else {
			return this.getRuleContext(i, ExpressionContext);
		}
	}
	public RBRACK(): TerminalNode[];
	public RBRACK(i: number): TerminalNode;
	public RBRACK(i?: number): TerminalNode | TerminalNode[] {
		if (i === undefined) {
			return this.getTokens(TrabalhoCompiladoresParser.RBRACK);
		} else {
			return this.getToken(TrabalhoCompiladoresParser.RBRACK, i);
		}
	}
	public expressionList(): ExpressionListContext[];
	public expressionList(i: number): ExpressionListContext;
	public expressionList(i?: number): ExpressionListContext | ExpressionListContext[] {
		if (i === undefined) {
			return this.getRuleContexts(ExpressionListContext);
		} else {
			return this.getRuleContext(i, ExpressionListContext);
		}
	}
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return TrabalhoCompiladoresParser.RULE_postfixExpression; }
	// @Override
	public enterRule(listener: TrabalhoCompiladoresListener): void {
		if (listener.enterPostfixExpression) {
			listener.enterPostfixExpression(this);
		}
	}
	// @Override
	public exitRule(listener: TrabalhoCompiladoresListener): void {
		if (listener.exitPostfixExpression) {
			listener.exitPostfixExpression(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TrabalhoCompiladoresVisitor<Result>): Result {
		if (visitor.visitPostfixExpression) {
			return visitor.visitPostfixExpression(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class PrimaryExpressionContext extends ParserRuleContext {
	public ID(): TerminalNode | undefined { return this.tryGetToken(TrabalhoCompiladoresParser.ID, 0); }
	public constant(): ConstantContext | undefined {
		return this.tryGetRuleContext(0, ConstantContext);
	}
	public STRING_LITERAL(): TerminalNode | undefined { return this.tryGetToken(TrabalhoCompiladoresParser.STRING_LITERAL, 0); }
	public LPAREN(): TerminalNode | undefined { return this.tryGetToken(TrabalhoCompiladoresParser.LPAREN, 0); }
	public expression(): ExpressionContext | undefined {
		return this.tryGetRuleContext(0, ExpressionContext);
	}
	public RPAREN(): TerminalNode | undefined { return this.tryGetToken(TrabalhoCompiladoresParser.RPAREN, 0); }
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return TrabalhoCompiladoresParser.RULE_primaryExpression; }
	// @Override
	public enterRule(listener: TrabalhoCompiladoresListener): void {
		if (listener.enterPrimaryExpression) {
			listener.enterPrimaryExpression(this);
		}
	}
	// @Override
	public exitRule(listener: TrabalhoCompiladoresListener): void {
		if (listener.exitPrimaryExpression) {
			listener.exitPrimaryExpression(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TrabalhoCompiladoresVisitor<Result>): Result {
		if (visitor.visitPrimaryExpression) {
			return visitor.visitPrimaryExpression(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class ExpressionListContext extends ParserRuleContext {
	public expression(): ExpressionContext[];
	public expression(i: number): ExpressionContext;
	public expression(i?: number): ExpressionContext | ExpressionContext[] {
		if (i === undefined) {
			return this.getRuleContexts(ExpressionContext);
		} else {
			return this.getRuleContext(i, ExpressionContext);
		}
	}
	public COMMA(): TerminalNode[];
	public COMMA(i: number): TerminalNode;
	public COMMA(i?: number): TerminalNode | TerminalNode[] {
		if (i === undefined) {
			return this.getTokens(TrabalhoCompiladoresParser.COMMA);
		} else {
			return this.getToken(TrabalhoCompiladoresParser.COMMA, i);
		}
	}
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return TrabalhoCompiladoresParser.RULE_expressionList; }
	// @Override
	public enterRule(listener: TrabalhoCompiladoresListener): void {
		if (listener.enterExpressionList) {
			listener.enterExpressionList(this);
		}
	}
	// @Override
	public exitRule(listener: TrabalhoCompiladoresListener): void {
		if (listener.exitExpressionList) {
			listener.exitExpressionList(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TrabalhoCompiladoresVisitor<Result>): Result {
		if (visitor.visitExpressionList) {
			return visitor.visitExpressionList(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class ConstantExpressionContext extends ParserRuleContext {
	public expression(): ExpressionContext {
		return this.getRuleContext(0, ExpressionContext);
	}
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return TrabalhoCompiladoresParser.RULE_constantExpression; }
	// @Override
	public enterRule(listener: TrabalhoCompiladoresListener): void {
		if (listener.enterConstantExpression) {
			listener.enterConstantExpression(this);
		}
	}
	// @Override
	public exitRule(listener: TrabalhoCompiladoresListener): void {
		if (listener.exitConstantExpression) {
			listener.exitConstantExpression(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TrabalhoCompiladoresVisitor<Result>): Result {
		if (visitor.visitConstantExpression) {
			return visitor.visitConstantExpression(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class ConstantContext extends ParserRuleContext {
	public INT_CONSTANT(): TerminalNode | undefined { return this.tryGetToken(TrabalhoCompiladoresParser.INT_CONSTANT, 0); }
	public FLOAT_CONSTANT(): TerminalNode | undefined { return this.tryGetToken(TrabalhoCompiladoresParser.FLOAT_CONSTANT, 0); }
	public CHAR_LITERAL(): TerminalNode | undefined { return this.tryGetToken(TrabalhoCompiladoresParser.CHAR_LITERAL, 0); }
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return TrabalhoCompiladoresParser.RULE_constant; }
	// @Override
	public enterRule(listener: TrabalhoCompiladoresListener): void {
		if (listener.enterConstant) {
			listener.enterConstant(this);
		}
	}
	// @Override
	public exitRule(listener: TrabalhoCompiladoresListener): void {
		if (listener.exitConstant) {
			listener.exitConstant(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TrabalhoCompiladoresVisitor<Result>): Result {
		if (visitor.visitConstant) {
			return visitor.visitConstant(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


