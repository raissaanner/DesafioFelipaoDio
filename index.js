let nome = "Pegasus"
console.log('O nome do herói é ' + nome);

let Xp = "6800"
console.log('Xp do herói é ' + Xp);

let nivel = "Ouro"
console.log('O nível do herói é ' + nivel);

switch(Xp){
    case "Xp<1000":
    console.log("Ferro")
    break
   
    case "Xp>=1001 && Xp<=2000":
    console.log("Bronze")
    break

    case "Xp>=2001 && Xp<=5000":
    console.log("Prata")
    break

    case "Xp>=5001 && Xp<=7000":
    console.log("Ouro")
    break

    case "Xp>=7001 && Xp<=8000":
    console.log("Platina")
    break

    case "Xp>=8001 && Xp<=9000":
    console.log("Ascendente")
    break

    case "Xp>=9001 && Xp<=10000":
    console.log("Imortal")
    break

    case "Xp>10001":
    console.log("Radiante")
    break
    
    default:
     nivel = "nivel nao classificado"

        console.log('O nome do herói é ' + nome + ' está no Xp ' + Xp + '.');
        
}