/*
═══════════════════════════════════════════════════════

🎮 XP TASKS

Archivo:
notifications.js

Responsabilidad:
Gestionar las notificaciones visuales de la
aplicación.

Ubicación:
js/

Autor:
Damian Sena

Versión:
1.0.0

═══════════════════════════════════════════════════════
*/

const Notifications = {

    container: null,



    init(){

        this.container = document.createElement("div");

        this.container.id = "notifications";

        document.body.appendChild(this.container);

    },



    success(message){

        this.show(message,"success");

    },



    error(message){

        this.show(message,"error");

    },



    info(message){

        this.show(message,"info");

    },



    show(message,type="info"){

        const toast = document.createElement("div");

        toast.className = `notification ${type}`;

        toast.textContent = message;

        this.container.appendChild(toast);



        requestAnimationFrame(()=>{

            toast.classList.add("show");

        });



        setTimeout(()=>{

            toast.classList.remove("show");



            setTimeout(()=>{

                toast.remove();

            },300);

        },2500);

    }

};

export default Notifications;