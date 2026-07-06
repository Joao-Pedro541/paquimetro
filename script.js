


class paquimetro{
    constructor() {
        this.valores = [
            { preco: 1.00, tempo: 30 },
            { preco: 1.75, tempo: 60 },
            { preco: 3.00, tempo: 120 }
        ];

        
    }

    pagar() {
        let tempo = 0
        const dinheiro = parseFloat(document.getElementById("valor").value)
        let valorApagar = 0 

        for (const item of this.valores) {

            if (parseFloat(item.preco) <= dinheiro){
                tempo = item.tempo
                valorApagar = item.preco
            }
        }

        if (tempo <= 0){
            document.getElementById("troco").textContent = "saldo insuficiente"
        }else{
        document.getElementById("tempoPaquimetro").textContent = "tempo definido para " + tempo + " minutos"
        let troco = dinheiro - valorApagar
        let trocoClamp = troco.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
        if (troco >= 0){ document.getElementById("troco").textContent = "troco: " + trocoClamp}
    }
    }

}

const paqui = new paquimetro()