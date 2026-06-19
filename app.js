let btn  = document.getElementById('btn');
let messageInput = document.getElementById('message');
let statusElement = document.getElementById('status');
let form = document.getElementById('form');


btn.addEventListener('click', async (e)=>{
    e.preventDefault();
    let message = messageInput.value.trim();
    
    if(!message){
        return;
    }

    const registration = await navigator.serviceWorker.ready;
    const serverWorker = navigator.serviceWorker.controller || registration.active;

    serverWorker.postMessage({
        type:"AJOUTER_MESSAGE", 
        message:{
            id:Date.now(), 
            contenu : message
        }
    })

    if(navigator.onLine){
        statusElement.textContent = "Envoie du message en cours ..."
    }else{
        statusElement.textContent = "Message enregistré; il sera envoyé au retour de la connexion"
    }

    form.reset();
})

navigator.serviceWorker.addEventListener("message", (event)=>{
    if(event.data.type === "SYNCHRONISATION_TERMINEE"){
         statusElement.textContent = event.data.nombre + "message envoyé"
    }
})

window.addEventListener("online", async () =>{
    statusElement.textContent = "Connexion rétablie, Synchronisation en cours ..."

    const register = await navigator.serviceWorker.ready
    const serverWorker = navigator.serviceWorker.controller || register.active;

    serverWorker.postMessage({
        type:"LANCER_SYNCHRONISATION"
    })
})

window.addEventListener("offline", ()=>{
    statusElement.textContent = "Vous êtes hors connexion"
})
