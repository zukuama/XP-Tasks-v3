/*
═══════════════════════════════════════════════════════

🎮 XP TASKS

Archivo:
tasks.js

Responsabilidad:
Gestionar todas las operaciones relacionadas
con las tareas.

Ubicación:
js/

Depende de:
• state.js

Utilizado por:
• ui.js

Autor:
Damian Sena

Versión:
2.0.0

═══════════════════════════════════════════════════════
*/

import State from "./state.js";

const Tasks = {

    init(){

        console.log("✅ Tasks iniciado");

    },



    create(title){

        title = title.trim();

        if(title === ""){

            return false;

        }

        State.addTask(title);

        return true;

    },



    getAll(){

        return State
            .getTasks()
            .sort((a,b)=>{

                if(a.completed !== b.completed){

                    return a.completed - b.completed;

                }

                return b.createdAt - a.createdAt;

            });

    },



    complete(id){

        State.completeTask(id);

    },



    remove(id){

        State.removeTask(id);

    },



    pendingCount(){

        return State
            .getTasks()
            .filter(task => !task.completed)
            .length;

    },



    completedCount(){

        return State
            .getTasks()
            .filter(task => task.completed)
            .length;

    },



    totalCount(){

        return State.getTasks().length;

    },



    clearCompleted(){

        const completed = State
            .getTasks()
            .filter(task => task.completed);

        completed.forEach(task=>{

            State.removeTask(task.id);

        });

    }

};

export default Tasks;