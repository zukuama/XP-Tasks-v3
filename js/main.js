/*
═══════════════════════════════════════════════════════

🎮 XP TASKS

Archivo:
main.js

Responsabilidad:
Punto de entrada de la aplicación.

Inicializa todos los módulos.

Ubicación:
js/

Autor:
Damian Sena

Versión:
2.0.0

═══════════════════════════════════════════════════════
*/

import State from "./state.js";
import Tasks from "./tasks.js";
import UI from "./ui.js";

const App = {

    init(){

        console.clear();

        console.log("🎮 XP Tasks");

        console.log("----------------------------");

        State.init();

        console.log("✅ Estado cargado");

        Tasks.init();

        console.log("✅ Tareas iniciadas");

        UI.init();

        console.log("✅ Interfaz iniciada");

        this.registerServiceWorker();

        console.log("🚀 Aplicación lista");

    },



    async registerServiceWorker(){

        if(!("serviceWorker" in navigator)){

            return;

        }

        try{

            await navigator.serviceWorker.register(

                "./service-worker.js"

            );

            console.log("✅ Service Worker registrado");

        }

        catch(error){

            console.error(

                "❌ Error registrando Service Worker",

                error

            );

        }

    }

};

document.addEventListener(

    "DOMContentLoaded",

    ()=>{

        App.init();

    }

);
