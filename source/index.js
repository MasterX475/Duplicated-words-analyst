export default function quebraEmParagrafos(texto){
    const paragrafos = texto.toLowerCase().split('\n')
    const contagem = paragrafos.flatMap((paragrafo) => {
        if (!paragrafo) return []
            return verificaPalavrasDuplicadas(paragrafo)
    })
    return contagem
}

function limpaPalavras(palavra){
    return palavra.replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g, '')
    // Expressão regular com replace, para limpar os caractéres especiais
}

function verificaPalavrasDuplicadas(texto){
    const listaPalavras = texto.split(' ')
    const resultado = {}
    listaPalavras.forEach(palavra => {
        if (palavra.length >= 3){
            const palavraLimpa = limpaPalavras(palavra)
            resultado[palavraLimpa] = (resultado[palavraLimpa] || 0) + 1
        }
    })
    return resultado
}