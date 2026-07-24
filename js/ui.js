/* 
   XP TASKS
   Archivo: ui.js
*/
import Tasks from "./tasks.js";
import State from "./state.js";

const UI = {
    input: null,
    button: null,
    list: null,
    xp: null,
    level: null,
    coins: null,
    xpFill: null,
    toast: null,
    installBtn: null,
    deferredPrompt: null,

    init(){
        this.input = document.getElementById("taskInput");
        this.button = document.getElementById("addTaskButton");
        this.list = document.getElementById("tasksList");
        this.level = document.getElementById("playerLevel");
        this.xp = document.getElementById("playerXP");
        this.coins = document.getElementById("playerCoins");
        this.xpFill = document.getElementById("xpFill");
        this.toast = document.getElementById("toast");
        this.installBtn = document.getElementById("installAppButton");

        // Eventos de Tareas
        this.button.addEventListener("click", () => {
            this.addTask();
        });

        this.input.addEventListener("keydown", event => {
            if(event.key === "Enter"){
                event.preventDefault();
                this.addTask();
            }
        });

        // Configuración de Instalación PWA
        this.initPWAInstall();

        this.render();
        this.input.focus();
    },

    initPWAInstall(){
        window.addEventListener('beforeinstallprompt', (e) => {
            // Evita el banner automático por defecto
            e.preventDefault();
            this.deferredPrompt = e;

            // Muestra el botón de instalación en la UI
            if(this.installBtn) {
                this.installBtn.style.display = 'inline-block';
            }
        });

        if(this.installBtn) {
            this.installBtn.addEventListener('click', async () => {
                if(!this.deferredPrompt) return;

                // Muestra la ventana nativa de instalación
                this.deferredPrompt.prompt();

                const { outcome } = await this.deferredPrompt.userChoice;
                if (outcome === 'accepted') {
                    console.log('El usuario aceptó instalar la app');
                }
                
                this.deferredPrompt = null;
                this.installBtn.style.display = 'none';
            });
        }

        // Si ya está instalada, oculta el botón
        window.addEventListener('appinstalled', () => {
            if(this.installBtn) {
                this.installBtn.style.display = 'none';
            }
            this.deferredPrompt = null;
            console.log('XP Tasks ya está instalada');
        });
    },

    addTask(){
        const text = this.input.value.trim();
        if(text === ""){
            this.input.focus();
            return;
        }
        Tasks.create(text);
        this.input.value = "";
        this.render();
        this.input.focus();
    },

    render(){
        this.list.innerHTML = "";
        const tasks = Tasks.getAll();

        if(tasks.length === 0){
            this.list.innerHTML = `
                <div class="emptyState">
                    <h3>Sin tareas</h3>
                    <p>Captura una idea para comenzar.</p>
                </div>
            `;
        } else {
            tasks.forEach(task => {
                const card = document.createElement("div");
                card.className = "taskCard";
                if(task.completed){
                    card.classList.add("completed");
                }
                card.innerHTML = `
                    <div class="taskLeft">
                        <input
                            type="checkbox"
                            ${task.completed ? "checked" : ""}
                        >
                        <span>${task.title}</span>
                    </div>
                    <button class="deleteButton">✕</button>
                `;

                card.querySelector("input").addEventListener("change", () => {
                    Tasks.complete(task.id);
                    this.showToast("+10 XP | +5 Monedas");
                    this.render();
                });

                card.querySelector(".deleteButton").addEventListener("click", () => {
                    Tasks.remove(task.id);
                    this.render();
                });

                this.list.appendChild(card);
            });
        }

        this.level.textContent = State.data.player.level;
        this.xp.textContent = State.data.player.xp;
        this.coins.textContent = State.data.player.coins;
        
        const percent = (State.data.player.xp / State.data.player.xpToNext) * 100;
        this.xpFill.style.width = percent + "%";
    },

    showToast(text){
        this.toast.textContent = text;
        this.toast.classList.add("show");
        clearTimeout(this.toastTimer);
        this.toastTimer = setTimeout(() => {
            this.toast.classList.remove("show");
        }, 1800);
    }
};

export default UI;
