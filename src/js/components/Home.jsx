// Es una función que devuelve JSX
// Un componente solo devuelve un elemento JSX, no devuelve dos o tres
// react es amable y sacara los fragmantos de react

import { Navbar } from "./Navbar"
import { News } from "./News"



export function Home() {
    // Todo el javascript necesario para que mi app haga cosas
    let style = {
        color: "orange",
        border: "1px solid red"
    }

    const nombres = [
        "Sofía",
        "Alejandro",
        "Valentina",
        "Mateo",
        "Isabella",
        "Sebastián",
        "Camila",
        "Santiago",
        "Lucía",
        "Daniel",
        "Valeria",
        "Joaquín",
        "Gabriela",
        "Nicolás",
        "Martina",
        "Benjamín",
        "Victoria",
        "Fernando",
        "Emilia",
        "Lucas"
    ];


    return (
        <>
            <Navbar />

            <h1 style={style} >Hola desde el home</h1>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Adipisci est, nisi cumque harum voluptatum soluta
                itaque cupiditate! Illo, sed ex delectus nostrum ab eaque debitis quidem, sapiente sequi repellendus placeat!</p>


            <div className="container">
                <div className="row">
                    {
                        nombres.map((item) => {
                            return (
                                <News name={item} />
                            )
                        })
                    }
                </div>
            </div>

        </>
    )
}