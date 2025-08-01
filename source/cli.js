import fs from 'fs'
import path from 'path'
import quebraEmParagrafos from './index.js'
import { montaSaidaArquivos } from './helpers.js'
import { Command } from 'commander'
import chalk from 'chalk'

const program = new Command()

program
    .version('1.0.0')
    .option('-t, --texto <string>', 'caminho do texto a ser processado')
    .option('-d, --destino <string>', 'caminho da pasta onde salvar o arquivo de resultados')
    .action((options) => {
        const{ texto, destino } = options

        if(!texto || !destino){
            console.error(chalk.red('erro: é necessário um texto e destino'))
            program.help()
            return
        }

        const caminhoTexto = path.resolve(texto)
        const caminhoDestino = path.resolve(destino)

        try{
            processaArquivo(caminhoTexto, caminhoDestino)
            console.log(chalk.green('texto processado com sucesso'))
        }catch(erro){
            console.log('ocorreu um erro', erro)
        }
    })

program.parse()

function processaArquivo(texto, destino){
    fs.readFile(texto, 'utf-8', (erro, texto) => {
        try {
            if (erro) throw erro
            const resultado = quebraEmParagrafos(texto)
            criaESalvaArquivo(resultado, destino)
        }
        catch (erro){
            console.log('erro esperado', erro.code)
        }
    })
}

async function criaESalvaArquivo(listaPalavras, endereco) {
    const arquivoNovo = `${endereco}/resultado.txt`
    const textoPalavras = montaSaidaArquivos(listaPalavras)
    try{
        await fs.promises.writeFile(arquivoNovo, textoPalavras)
        console.log('arquivo criado');
    } catch(erro) {
        throw erro
    }
}