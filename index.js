import express from 'express'

const app = express ()

app.use(
    express.urlencoded({
        extend: true
    }) 
)

app.use(express.json())

app.get ('/', (req, res) =>{
    let propriedades_potencia ={
       
        primeira : 'Multiplicação de potências de mesma base: Conserva-se a base e somam-se os expoentes: \(a^{m}\cdot a^{n}=a^{m+n}\).',
        segunda :'Divisão de potências de mesma base: Conserva-se a base e subtraem-se os expoentes: \(\frac{a^{m}}{a^{n}}=a^{m-n}\) (com \(a\ne 0\)).',
        terceira :'Potência de potência: Conserva-se a base e multiplicam-se os expoentes: \((a^{m})^{n}=a^{m\cdot n}\).',
        quarta :'Potência de um produto: O expoente é aplicado a cada fator: \((a\cdot b)^{n}=a^{n}\cdot b^{n}\).',
        quinta : 'Potência de um quociente: O expoente é aplicado ao numerador e ao denominador: \(\left(\frac{a}{b}\right)^{n}=\frac{a^{n}}{b^{n}}\) (com \(b\ne 0\)). ',
        sexta: 'Expoente zero: Qualquer número (diferente de zero) elevado a zero é igual a 1: \(a^{0}=1\) (\(a\ne 0\)).',
        setima:'Expoente um: Qualquer número elevado a um é ele mesmo: \(a^{1}=a\).',
        oitava:'Expoente negativo: Inverte-se a base para tornar o expoente positivo: \(a^{-n}=\frac{1}{a^{n}}\).',
        nona:'Expoente fracionário: Representa uma raiz: \(a^{\frac{m}{n}}=\sqrt[n]{a^{m}}\).'
    }
    res.json (propriedades_potencia)
})

app.get('/ex1', (req, res) =>{
    let ex1 = {
         questao_1:'O valor da expressão 20x3 + 2x2y5, para x = - 4 e y = 2 é: a) 256 b) - 400 c) 400 d) - 256',

         resolucao: 'resposta correta: d) -256'       
    }
    res.json(ex1)
})

app.get('/ex2', (req, res) =>{
    let ex2 = {
        questao_2:'Em um sítio há 12 árvores. Cada árvore possui 12 galhos e em cada galho tem 12 maçãs. Quantas maçãs existem no sítio? a) 144 b) 1224 c) 1564 d) 1728',

        resolucao: 'resposta correta: d)1728'    
    }
    res.json(ex2)
})

app.get('/ex3', (req, res) =>{
    let ex3 = {
        questao_3:'Qual é o valor de 33? A) 6 B) 9 C) 18 D) 27 E) 81',

        resolucao: 'resposta correta: d)27'    
    }
    res.json(ex3)
})

app.get('/ex4', (req, res) =>{
    let ex4 = {
        questao_4:'Qual é o valor de (-2)3: A) -6 B) 6 C) 8 D) -8 E) 4',

        resolucao: 'resposta correta : d)-8'    
    }
    res.json(ex4)
})


app.get('/ex5', (req, res) =>{
    let ex5 = {
        questao_5:'Um vírus dobra de quantidade a cada hora. Se inicialmente há 1 célula infectada, quantas células estarão infectadas após 6 horas? A) 6 B) 32 C) 36 D) 48 E)64',

        resolucao: 'resposta correta : e )64'    
    }
    res.json(ex5)
})

app.get('/ex6', (req, res) =>{
    let ex6 = {
        questao_6:'Em uma fazenda, cada galinheiro tem 2 galinhas e cada galinha bota 2 ovos por dia. Quantos ovos são produzidos em 5 dias, se há 23 galinheiros? A) 80 B) 64 C) 100 D) 120 E) 160',

        resolucao: 'resposta correta: e) 160'    
    }
    res.json(ex6)
})

app.get('/ex7', (req, res) =>{
    let ex7 = {
        questao_7:'Uma empresa de tecnologia dobra sua capacidade de processamento a cada ano. Se hoje ela tem 128 GB de capacidade, e isso corresponde a 2x, então o número de anos que se passaram foi: A) 5 B) 6 C) 7 D) 8 E) 9',

        resolucao: 'resposta correta: e) 7 '    
    }
    res.json(ex7)
})

app.get('/ex8', (req, res) =>{
    let ex8 = {
        questao_8:'Uma colmeia de abelhas tem 26 células. Sabendo que cada célula pode abrigar exatamente 3² abelhas, qual é o total de abelhas que essa colmeia pode comportar? A) 512 B) 576 C) 612 D) 720 E) 768',

        resolucao: 'resposta correta : b)576'    
    }
    res.json(ex8)
})

app.get('/ex9', (req, res) =>{
    let ex9= {
        questao_9:'Uma empresa usa um código de segurança formado por letras e números. Se para cada uma das 5 posições possíveis há 26 letras ou 10 dígitos (0 a 9), e se um código só usa números, quantos códigos diferentes de 5 dígitos podem ser criados? A) 10.000 B) 90.000 C) 100.000 D) 110.000 E) 120.000',

        resolucao: 'resposta correta: c)100.000'    
    }
    res.json(ex9)
})

app.get('/ex10', (req, res) =>{
    let ex10= {
        questao_10:'Em uma expedição de exploração espacial, um astronauta registrou a quantidade de oxigênio restante no seu tanque de forma exponencial. Se o tanque tinha inicialmente 38  litros de oxigênio, e perdeu 35  litros devido a vazamento, qual é a razão entre a quantidade de combustível inicial e a quantidade de combustível perdido? A) 3 B) 32 C) 33 D) 34 E) 35',

        resolucao: 'resposta correta : c)33'    
    }
    res.json(ex10)
})

app.get('/ex11', (req, res) =>{
    let ex11= {
        questao_11:' (ESPM) O número que se deve somar a 456788² para se obter 456789² é A)456789 B)1 C)456788 D)913578 E)913577',

        resolucao: 'resposta correta : e)913577 '   
    }
    res.json(ex11)
})


app.get('/ex12', (req, res) =>{
    let ex12= {
        questao_12:'  (UECE) O resto da divisão de (264 + 1) por (232 + 1) é igual a: A)0 B)1 C)2 D)4 E)7',

        resolucao: 'resposta correta : c) 2 '   
    }
    res.json(ex12)
})
app.get('/ex13', (req, res) =>{
    let ex13= {
        questao_13:'  (UECE) O resto da divisão de (264 + 1) por (232 + 1) é igual a: A)0 B)1 C)2 D)4 E)7',
        resolucao: 'resposta correta : c) 2 '   
    }
    res.json(ex13)
})

app.get('/ex14', (req, res) =>{
    let ex14= {
        questao_14:'  (UFRGS) O algarismo das unidades da soma 4454 +5545 é: A)0 B)1 C)2 D)4 E)3',
        resolucao: 'resposta correta : b)1 '   
    }
    res.json(ex14)
})

app.get('/ex15', (req, res) =>{
    let ex15= {
        questao_15:' (EPCAR) Considere a = 1150, b = 4100 e c = 2150 e assinale a alternativa correta. A)C<a<b B)C<b<a C)A<b<c D)A<c<b',
        resolucao: 'resposta correta : a) C<a<b '   
    }
    res.json(ex15)
})


app.listen(3000, () => {
    console.log ('Server is running on http://localhost:3000')
})