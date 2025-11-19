grammar TrabalhoCompiladores;

/*
 * =============================================================================
 * REGRAS DO PARSER (ANÁLISE SINTÁTICA)
 * =============================================================================
 */

program: (toplevelDeclaration)+ EOF;

toplevelDeclaration
    : directive
    | functionDefinition
    | declaration
    ;

directive
    : (INCLUDE STRING_LITERAL) // REMOVIDO: | HEADER_FILE
    | (DEFINE ID expression)
    ;

functionDefinition
    : (type | VOID) ID '(' parameterList? ')' block
    ;

parameterList
    : parameter (',' parameter)*
    ;

parameter
    : type ID ('[' expression? ']')*
    ;

block
    : '{' (statement)* '}'
    ;

declaration
    : (variableDeclaration | structOrUnionDeclaration) ';'
    ;

variableDeclaration
    : type ID ('[' expression? ']')* ('=' expression)?
    ;

type
    : INT | FLOAT | CHAR | STRING | structOrUnionType
    ;

structOrUnionDeclaration
    : (STRUCT | UNION) ID? '{' (variableDeclaration ';')+ '}'
    ;

structOrUnionType
    : (STRUCT | UNION) ID
    ;

statement
    : block
    | declaration
    | expressionStatement
    | selectionStatement
    | iterationStatement
    | ioStatement
    | jumpStatement
    ;

jumpStatement
    : RETURN expression? ';'
    ;

expressionStatement
    : expression? ';'
    ;

ioStatement
    : (PRINTF | SCANF | GETS | PUTS) '(' expressionList? ')' ';'
    ;

selectionStatement
    : IF '(' expression ')' statement (ELSE statement)?
    | SWITCH '(' expression ')' '{' (caseStatement)* (defaultStatement)? '}'
    ;

caseStatement
    : CASE constantExpression ':' (statement)*
    ;

defaultStatement
    : DEFAULT ':' (statement)*
    ;

iterationStatement
    : WHILE '(' expression ')' statement
    | DO statement WHILE '(' expression ')' ';'
    | FOR '(' expressionStatement expressionStatement expression? ')' statement
    ;

// --- HIERARQUIA DE EXPRESSÃO ---

expression
    : assignmentExpression
    ;

assignmentExpression
    : logicalOrExpression
    | unaryExpression (ASSIGN) assignmentExpression
    ;

logicalOrExpression
    : logicalAndExpression (LOGICAL_OR logicalAndExpression)*
    ;

logicalAndExpression
    : equalityExpression (LOGICAL_AND equalityExpression)*
    ;

equalityExpression
    : relationalExpression ((EQUAL | NOT_EQUAL) relationalExpression)*
    ;

relationalExpression
    : additiveExpression ((LESS | GREATER | LESS_EQUAL | GREATER_EQUAL) additiveExpression)*
    ;

additiveExpression
    : multiplicativeExpression ((ADD | SUB) multiplicativeExpression)*
    ;

multiplicativeExpression
    : unaryExpression ((MUL | DIV | MOD) unaryExpression)*
    ;

unaryExpression
    : postfixExpression
    | (ADD | SUB | LOGICAL_NOT) unaryExpression
    ;

postfixExpression
    : primaryExpression ( '.' ID | '(' expressionList? ')' | '[' expression ']' )*
    ;

primaryExpression
    : ID
    | constant
    | STRING_LITERAL
    | '(' expression ')'
    ;

expressionList
    : expression (',' expression)*
    ;

constantExpression
    : expression
    ;

constant
    : INT_CONSTANT
    | FLOAT_CONSTANT
    | CHAR_LITERAL
    ;

/*
 * =============================================================================
 * REGRAS DO LEXER (ANÁLISE LÉXICA)
 * =============================================================================
 */

INT: 'int';
FLOAT: 'float';
CHAR: 'char';
STRING: 'string';
VOID: 'void';

IF: 'if';
ELSE: 'else';
SWITCH: 'switch';
CASE: 'case';
DEFAULT: 'default';
FOR: 'for';
WHILE: 'while';
DO: 'do';
RETURN: 'return';

PRINTF: 'printf';
SCANF: 'scanf';
GETS: 'gets';
PUTS: 'puts';

STRUCT: 'struct';
UNION: 'union';

INCLUDE: '#include';
DEFINE: '#define';

ASSIGN: '=';
EQUAL: '==';
NOT_EQUAL: '!=';
LESS: '<';
GREATER: '>';
LESS_EQUAL: '<=';
GREATER_EQUAL: '>=';
ADD: '+';
SUB: '-';
MUL: '*';
DIV: '/';
MOD: '%';
LOGICAL_AND: '&&';
LOGICAL_OR: '||';
LOGICAL_NOT: '!';
DOT: '.';

LPAREN: '(';
RPAREN: ')';
LBRACE: '{';
RBRACE: '}';
LBRACK: '[';
RBRACK: ']';
SEMICOLON: ';';
COMMA: ',';
COLON: ':';

ID: [a-zA-Z_] [a-zA-Z_0-9]*;

INT_CONSTANT: [0-9]+;
FLOAT_CONSTANT: [0-9]+ '.' [0-9]+;
CHAR_LITERAL: '\'' . '\'';
STRING_LITERAL: '"' (~["])* '"';
// HEADER_FILE REMOVIDO DAQUI

LINE_COMMENT: '//' ~[\r\n]* -> skip;
COMMENT: '/*' .*? '*/' -> skip;
WS: [ \t\r\n]+ -> skip;