/*
═══════════════════════════════════════════════════════

🎮 XP TASKS

Archivo:
storage.js

Responsabilidad:
Administrar el almacenamiento local de la
aplicación utilizando LocalStorage.

Este módulo centraliza todas las operaciones
de lectura y escritura para evitar acceder
directamente a LocalStorage desde el resto
de la aplicación.

Ubicación:
js/

Depende de:
Ninguna.

Utilizado por:
• state.js
• tasks.js
• ui.js

Autor:
Damian Sena

Versión:
1.0.0

═══════════════════════════════════════════════════════
*/

const Storage = {

    prefix: "xpTasks",



    // =====================================
    // Obtener nombre completo de la clave
    // =====================================

    key(name){

        return `${this.prefix}.${name}`;

    },



    // =====================================
    // Guardar datos
    // =====================================

    save(name, value){

        try{

            localStorage.setItem(

                this.key(name),

                JSON.stringify(value)

            );

            return true;

        }catch(error){

            console.error(

                "❌ Error guardando datos",

                error

            );

            return false;

        }

    },



    // =====================================
    // Leer datos
    // =====================================

    load(name, defaultValue = null){

        try{

            const value = localStorage.getItem(

                this.key(name)

            );

            if(value === null){

                return defaultValue;

            }

            return JSON.parse(value);

        }catch(error){

            console.error(

                "❌ Error leyendo datos",

                error

            );

            return defaultValue;

        }

    },



    // =====================================
    // Eliminar dato
    // =====================================

    remove(name){

        localStorage.removeItem(

            this.key(name)

        );

    },



    // =====================================
    // Verificar existencia
    // =====================================

    exists(name){

        return localStorage.getItem(

            this.key(name)

        ) !== null;

    },



    // =====================================
    // Limpiar todos los datos de XP Tasks
    // =====================================

    clear(){

        const keys = [];

        for(let i = 0; i < localStorage.length; i++){

            const key = localStorage.key(i);

            if(key && key.startsWith(this.prefix)){

                keys.push(key);

            }

        }

        keys.forEach(

            key => localStorage.removeItem(key)

        );

    }

};

export default Storage;