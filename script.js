const btnClaro = document.getElementById("btn-claro");
const btnEscuro = document.getElementById("btn-escuro");

btnClaro.addEventListener("click", () => {
  document.body.classList.remove("dark-mode");
});

btnEscuro.addEventListener("click", () => {
  document.body.classList.add("dark-mode");
});

function Bissexto(Ano){
    return(Ano % 4 === 0 && Ano % 100 !== 0) || (Ano % 400 === 0);
}
function IdadeDias(){
    let hoje = new Date();
    let DiaAtual = hoje.getDate();
    let MesAtual = hoje.getMonth()+1;
    let AnoAtual = hoje.getFullYear(); 

    let data = document.getElementById('DataNasc').value;
    let idade = new Date(data);
    let Dia = idade.getDate();
    let Mes = idade.getMonth()+1;
    let Ano = idade.getFullYear();
    
    function QtdDiasAno(Dia, Mes, Ano){
        let  Meses = [0, 31, Bissexto(Ano)? 29: 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
        let TotalDias = Dia;
        for(let i=1; i<Mes; i++){
        TotalDias += Meses[i];
        }
        return TotalDias;
    }

let DiasNasc = QtdDiasAno(Dia, Mes, Ano);
let DiasHoje = QtdDiasAno(DiaAtual, MesAtual, AnoAtual);

let TotalDias = 0;
for(let i= Ano; i<AnoAtual; i++){
    TotalDias += Bissexto(i)? 366: 365;
}

    TotalDias += DiasHoje - DiasNasc;
    return TotalDias;
}

function IdadeMeses(){
    let hoje = new Date();
    let DiaAtual = hoje.getDate();
    let MesAtual = hoje.getMonth()+1;
    let AnoAtual = hoje.getFullYear(); 

    let data = document.getElementById('DataNasc').value;
    let idade = new Date(data);
    let Dia = idade.getDate();
    let Mes = idade.getMonth()+1;
    let Ano = idade.getFullYear();

    let AnosDif = AnoAtual-Ano;
    let MesesDif = MesAtual-Mes;

    if (MesAtual < Mes || (MesAtual === Mes && DiaAtual < Dia)) {
        AnosDif--;
        MesesDif += 12;
    }

    let Total = AnosDif * 12 + MesesDif;
    return Total;
}

function IdadeAnos(){
    let hoje = new Date();
    let DiaAtual = hoje.getDate();
    let MesAtual = hoje.getMonth()+1;
    let AnoAtual = hoje.getFullYear(); 

    let data = document.getElementById('DataNasc').value;
    let idade = new Date(data);
    let Dia = idade.getDate();
    let Mes = idade.getMonth()+1;
    let Ano = idade.getFullYear();

    let Idade = AnoAtual - Ano;
    if (MesAtual < Mes || (MesAtual === Mes && DiaAtual < Dia)){
        Idade--;
    }
    return Idade;
}

function calculos(){
    let saida = document.getElementById('saida');
    let Nome = (document.getElementById('Nome').value);
    saida.innerHTML = `<p>Olá ${Nome}.</p>
    <p>Sua idade em dias é ${IdadeDias()} dias.</p>
    <p>Sua idade em meses é ${IdadeMeses()} meses.</p>
    <p>Sua idade em anos é ${IdadeAnos()} anos.</p>`
}

