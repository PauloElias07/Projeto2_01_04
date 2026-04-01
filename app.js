import fs from 'fs/promises'
import chalk from 'chalk'

// Expressão Regular fornecida
const regexLinks = /\[([^\]]*)\]\((https?:\/\/[^$#\s].[^\s]*)\)/g

async function extrairLinks() {
    try {

        const texto = await fs.readFile('Projeto2_Arquivo.md', 'utf-8')

        const resultados = [...texto.matchAll(regexLinks)]

        if(resultados.length === 0){
            console.log("Nenhum link encontrado.")
            return
        }

        resultados.forEach(link => {
            const nome = link[1]
            const url = link[2]

            console.log(`Referência: ${nome} | Link: ${url}`)
        })

    } catch (erro) {

        console.log(
            chalk.bgRed.white("ERRO: Arquivo não encontrado ou não pode ser lido.")
        )

    }
}

extrairLinks()