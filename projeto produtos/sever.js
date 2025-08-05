const sever = express();

const PORT = 80

sever.listen(
    PORT, ()=>{
        console.log(`O servidor esta utilizando a porta local ${PORT}`)
    }
)