import axios from "axios";

class Pokemon_Command{
    program;

    constructor(program){
        this.program=program;
    }

    register(){
        this.program
        .command("pokemon <name>")
        .description("Get Pokemon information")
        .action((name)=>this.getPokemon(name))
    }

    async getPokemon(name){
        try{
            const res = await axios.get(`https://pokeapi.co/api/v2/pokemon/${name.toLowerCase()}`)
            const data = res.data
            console.log(`Name: ${data.name}`)
            console.log(`Height: ${data.height}`)
            console.log(`Weight: ${data.weight}`)
        }catch(err){
            console.log("Pokemon not found!")
        }
    }
}

export = Pokemon_Command;
