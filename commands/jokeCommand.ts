import axios from "axios";

class Joke_Command{
    program;

    constructor(program){
        this.program=program;
    }
    
    register(){
        this.program.command("joke")
        .description("Get a random joke")
        .action(()=>this.joke())
    }

    async joke(){
        try{
             const res = await axios.get("https://official-joke-api.appspot.com/random_joke")
            const data = res.data
             console.log(data.setup)
             console.log(data.punchline)
        }catch(err){
             console.log(err)
         }
    }

}

export = Joke_Command;


// program
// .command("joke")
// .description("Random Joke")
// .action(async() => {
//     try{
//         const res = await axios.get("https://official-joke-api.appspot.com/random_joke")
//         const data = res.data
//         console.log(data.setup)
//         console.log(data.punchline)
//     }catch(err){
//         console.log(err)
//     }
// })
