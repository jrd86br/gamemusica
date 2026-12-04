import { Personagem } from "./Personagem.ts";
import { Mania } from "./Mania.ts";
import { Local } from "./Local.ts";

//TODO: Local tem que ser uma classe. Ex.: Bar do Zé, Porto, Rua XPTO
//TODO: Custo Energia não obrigatório na criação, mas gerado randomicamente entre X e Y.
export abstract class Show {
    protected _localShow: Local;
    protected premioBase: number;
    protected custoEnergia: number;
    protected popularidadeMinima: number;
    protected skillMinima: number;

    constructor(
        localShow: Local,
        premioBase: number,
        popularidadeMinima: number,
        skillMinima: number,
        custoEnergia: number
    ) {
        this._localShow = localShow;
        this.premioBase = premioBase;
        this.popularidadeMinima = popularidadeMinima;
        this.skillMinima = skillMinima;
        this.custoEnergia = custoEnergia;
    }

    get localShow(): Local {
        return this._localShow;
    }
    get premio(): number {
        return this.premioBase;
    }

    get popMinima(): number {
        return this.popularidadeMinima;
    }

    get skillExigida(): number {
        return this.skillMinima;
    }

    desbloqueado(personagem: Personagem): boolean {
        return personagem.popularidade >= this.popularidadeMinima && personagem.skill >= this.skillMinima;
    }

    podeTocar(personagem: Personagem): boolean {
        return personagem.energia >= this.custoEnergia;
    }

    tocar(personagem: Personagem, teclado: (msg: string) => string): number {
        personagem.gastarEnergia(this.custoEnergia);

        const mania = new Mania(teclado);
        const precisao = mania.jogar(personagem.skill);

        const ganho = this.calcularGanho(precisao);
        personagem.ganharPopularidade(this.calcularPopularidade(precisao));

        personagem.receberMoney(ganho);
        return ganho;
    }

    protected abstract calcularGanho(precisao: number): number;
    protected abstract calcularPopularidade(precisao: number): number;
    abstract descricao(): string;
    
}