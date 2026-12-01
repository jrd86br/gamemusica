import { Personagem } from "./Personagem";
import { Equip } from "./equip";

describe("Testes Unitários - Classe Personagem", () => {

    
    test("Deve aumentar a skill e diminuir a energia ao treinar com energia suficiente", () => {
      
        const guitarra = new Equip("Guitarra", "Corda");
        const arthur = new Personagem(guitarra);
        arthur._nome = "Arthur";
        const skillInicial = arthur._skill;
        const energiaInicial = arthur._energia;

       
        arthur.treinarSkill();

       
        expect(arthur._skill).toBeGreaterThan(skillInicial);
        expect(arthur._energia).toBeLessThan(energiaInicial);
    });

    
    test("Não deve ultrapassar 100 de energia ao descansar", () => {
        
        const baixo = new Equip("Baixo", "Corda");
        const bernardo = new Personagem(baixo);
        bernardo._energia = 95;

        
        bernardo.descansar();

        
        expect(bernardo._energia).toBe(100);
    });

   
    test("Deve zerar a energia sem deixá-la negativa quando o gasto supera a energia restante", () => {
        
        const guitarra = new Equip("Guitarra", "Corda");
        const arthur = new Personagem(guitarra);
        arthur._energia = 5; 

       
        arthur.treinarSkill();

        
        expect(arthur._energia).toBe(0);
    });

    
    test("Deve lançar um erro ou impedir ganho ao tentar treinar com energia zerada", () => {
        
        const guitarra = new Equip("Guitarra", "Corda");
        const arthur = new Personagem(guitarra);
        arthur._energia = 0;

        
        expect(() => {
            arthur.treinarSkill();
        }).toThrow();
    });

    
});