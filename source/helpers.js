function filtraOcorrencias(paragrafo){
    return Object.keys(paragrafo).filter(chave => paragrafo[chave] > 1)
}

export function montaSaidaArquivos(listaPalavras){
    let textoFinal = ''
    listaPalavras.forEach((paragrafo, indice) => {
        const duplicadas = filtraOcorrencias(paragrafo).join(', ')
        if (duplicadas){
        textoFinal += `As palavras repetidas no parágrafo ${indice + 1}: ${duplicadas} \n`
        }
    }) 
    return textoFinal
}