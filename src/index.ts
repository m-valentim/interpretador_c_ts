import { CharStreams, CommonTokenStream } from "antlr4ts";
import * as fs from "fs";
import * as path from "path";

// Importa o Lexer e Parser gerados pelo ANTLR
import { TrabalhoCompiladoresLexer } from "./parser/TrabalhoCompiladoresLexer";
import { TrabalhoCompiladoresParser } from "./parser/TrabalhoCompiladoresParser";

// Nossos dois "Visitors"
import { SemanticAnalyzer } from "./SemanticAnalyzer";
import { Interpreter } from "./Interpreter";

// Regex para encontrar linhas #include "arquivo.h"
const includeRegex = /^\s*#include\s*"(.*?)"/gm;

/**
 * Pré-processador.
 * Lê um arquivo e substitui recursivamente todos os #include pelo conteúdo dos arquivos referenciados.
 */
function preprocess(mainFilePath: string, processedFiles = new Set<string>()): string {
    const absPath = path.resolve(mainFilePath);

    // Prevenção contra loops infinitos (ex: A inclui B, B inclui A)
    if (processedFiles.has(absPath)) {
        console.warn(`Aviso: Detectada inclusão circular de ${absPath}.`);
        return ""; 
    }
    processedFiles.add(absPath);

    let fileContent: string;
    try {
        fileContent = fs.readFileSync(absPath, "utf-8");
    } catch (e) {
        console.error(`ERRO DE PRÉ-PROCESSAMENTO: Não foi possível ler o arquivo ${absPath}`);
        return "";
    }

    const baseDir = path.dirname(absPath);

    // Encontra todos os #include e os substitui recursivamente
    const processedContent = fileContent.replace(includeRegex, (match, includeFile) => {
        const includePath = path.resolve(baseDir, includeFile);
        return preprocess(includePath, processedFiles); // Chama a si mesmo
    });

    return processedContent;
}


// Função principal
function main() {
  console.log("Iniciando compilador...");

  // --- ETAPA 0: PRÉ-PROCESSAMENTO ---
  const mainFilePath = path.resolve(__dirname, "../test.lang");
  console.log(`Pré-processando: ${mainFilePath}`);
  const input = preprocess(mainFilePath);
  // --- FIM DA ETAPA 0 ---


  // 1. Carrega o CharStream (a partir do código pré-processado)
  const chars = CharStreams.fromString(input);
  const lexer = new TrabalhoCompiladoresLexer(chars);

  // 2. Cria o TokenStream e o Parser
  const tokens = new CommonTokenStream(lexer);
  const parser = new TrabalhoCompiladoresParser(tokens);

  // 3. Gera a Árvore Sintática (AST)
  console.log("Gerando Árvore Sintática (AST)...");
  const tree = parser.program();

  // --- ETAPA 1: ANÁLISE SEMÂNTICA ---
  console.log("\n--- INICIANDO ANÁLISE SEMÂNTICA ---");
  const analyzer = new SemanticAnalyzer();
  analyzer.visit(tree);
  console.log("--- ANÁLISE SEMÂNTICA CONCLUÍDA ---");

  // --- ETAPA 2: INTERPRETAÇÃO (EXECUÇÃO) ---
  console.log("\n--- INICIANDO INTERPRETADOR ---");
  const interpreter = new Interpreter(analyzer.symbolTable); 
  interpreter.visit(tree);
  console.log("--- INTERPRETAÇÃO CONCLUÍDA ---");
}

// Executa a função principal
main();