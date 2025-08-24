
import express,{Application} from "express";
// import { Routes } from "./routes/routes";



const app:Application= express();
app.use(express.json());


app.get("/", (req,res) => {
    res.send("Hello World");

});


const PORT =3000;
app.listen(PORT, () => {
     console.log(`Server is running on port ${PORT}`);
});


// easily identify compile time errors in Typescripts
