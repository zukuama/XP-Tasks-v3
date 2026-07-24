/*
═══════════════════════════════════════════════════════

🎮 XP TASKS

Archivo:
state.js

Responsabilidad:
Mantener el estado completo de la aplicación.

Ubicación:
js/

Autor:
Damian Sena

Versión:
2.0.0

═══════════════════════════════════════════════════════
*/

import Storage from "./storage.js";

const State = {

    data: {

        player: {

            level: 1,

            xp: 0,

            xpToNext: 100,

            coins: 0

        },

        tasks: []

    },



    init(){

        const saved = Storage.load("state", null);

        if(saved){

            this.data = saved;

        }

    },



    save(){

        Storage.save("state", this.data);

    },



    getTasks(){

        return this.data.tasks;

    },



    addTask(title){

        this.data.tasks.unshift({

            id: crypto.randomUUID(),

            title,

            completed: false,

            createdAt: Date.now()

        });

        this.save();

    },



    completeTask(id){

        const task = this.data.tasks.find(

            task => task.id === id

        );

        if(!task || task.completed){

            return;

        }

        task.completed = true;

        this.addXP(10);

        this.addCoins(5);

        this.save();

    },



    removeTask(id){

        this.data.tasks = this.data.tasks.filter(

            task => task.id !== id

        );

        this.save();

    },



    addXP(amount){

        this.data.player.xp += amount;

        while(

            this.data.player.xp >=

            this.data.player.xpToNext

        ){

            this.data.player.xp -=

            this.data.player.xpToNext;

            this.data.player.level++;

        }

        this.save();

    },



    addCoins(amount){

        this.data.player.coins += amount;

        this.save();

    }

};

export default State;