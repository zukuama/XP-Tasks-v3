/*
═══════════════════════════════════════════════════════

🎮 XP TASKS

Archivo:
service-worker.js

Responsabilidad:
Permitir que XP Tasks funcione como una
Progressive Web App (PWA).

Autor:
Damian Sena

Versión:
1.0.0

═══════════════════════════════════════════════════════
*/

const CACHE_NAME = "xp-tasks-v1";

const FILES = [

    "./",

    "./index.html",

    "./manifest.json",

    "./css/app.css",

    "./js/main.js",

    "./js/storage.js",

    "./js/state.js",

    "./js/tasks.js",

    "./js/ui.js"

];



self.addEventListener(

    "install",

    event=>{

        event.waitUntil(

            caches.open(CACHE_NAME)

            .then(cache=>{

                return cache.addAll(FILES);

            })

        );

        self.skipWaiting();

    }

);



self.addEventListener(

    "activate",

    event=>{

        event.waitUntil(

            caches.keys()

            .then(keys=>{

                return Promise.all(

                    keys.map(key=>{

                        if(key!==CACHE_NAME){

                            return caches.delete(key);

                        }

                    })

                );

            })

        );

        self.clients.claim();

    }

);



self.addEventListener(

    "fetch",

    event=>{

        event.respondWith(

            caches.match(event.request)

            .then(response=>{

                return response || fetch(event.request);

            })

        );

    }

);