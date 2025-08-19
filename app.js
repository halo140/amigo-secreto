// Array para almacenar los nombres de los amigos
let amigos = [];

/**
 * Función para agregar un amigo a la lista
 * Valida que el campo no esté vacío y actualiza la lista visual
 */
function agregarAmigo() {
    // Capturar el valor del campo de entrada
    const inputAmigo = document.getElementById('amigo');
    const nombreAmigo = inputAmigo.value.trim();
    
    // Validar que el campo no esté vacío
    if (nombreAmigo === '') {
        alert('Por favor, inserte un nombre.');
        return;
    }
    
    // Validar que solo contenga letras y espacios (no números)
    const soloLetras = /^[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ\s]+$/;
    if (!soloLetras.test(nombreAmigo)) {
        alert('Por favor, ingrese solo nombres válidos (sin números ni caracteres especiales).');
        return;
    }
    
    // Validar que no sea solo espacios
    if (nombreAmigo.replace(/\s/g, '') === '') {
        alert('Por favor, inserte un nombre válido.');
        return;
    }
    
    // Actualizar el array de amigos
    amigos.push(nombreAmigo);
    
    // Limpiar el campo de entrada
    inputAmigo.value = '';
    
    // Actualizar la lista visual
    actualizarListaAmigos();
}

/**
 * Función para actualizar la lista visual de amigos
 * Recorre el array y crea elementos <li> para cada nombre
 */
function actualizarListaAmigos() {
    // Obtener el elemento de la lista
    const lista = document.getElementById('listaAmigos');
    
    // Limpiar la lista existente
    lista.innerHTML = '';
    
    // Iterar sobre el array y crear elementos de lista
    for (let i = 0; i < amigos.length; i++) {
        const li = document.createElement('li');
        li.textContent = amigos[i];
        lista.appendChild(li);
    }
}

/**
 * Función para sortear un amigo de manera aleatoria
 * Selecciona aleatoriamente un nombre del array y lo muestra
 */
function sortearAmigo() {
    // Validar que haya amigos disponibles
    if (amigos.length === 0) {
        alert('No hay amigos en la lista. Por favor, agregue al menos un nombre.');
        return;
    }
    
    // Generar un índice aleatorio
    const indiceAleatorio = Math.floor(Math.random() * amigos.length);
    
    // Obtener el nombre sorteado
    const amigoSorteado = amigos[indiceAleatorio];
    
    // Mostrar el resultado
    const resultado = document.getElementById('resultado');
    resultado.innerHTML = `
        <li>🎉 El amigo secreto sorteado es: <strong>${amigoSorteado}</strong> 🎉</li>
        <li><button class="button-reset" onclick="jugarNuevamente()">🔄 Jugar Nuevamente</button></li>
    `;
}

/**
 * Función para reiniciar el juego completamente
 * Limpia la lista de amigos, el resultado y el campo de entrada
 */
function jugarNuevamente() {
    // Limpiar el array de amigos
    amigos = [];
    
    // Limpiar la lista visual de amigos
    const lista = document.getElementById('listaAmigos');
    lista.innerHTML = '';
    
    // Limpiar el resultado
    const resultado = document.getElementById('resultado');
    resultado.innerHTML = '';
    
    // Limpiar el campo de entrada
    const inputAmigo = document.getElementById('amigo');
    inputAmigo.value = '';
    
    // Enfocar el campo de entrada para facilitar el uso
    inputAmigo.focus();
}

// Permitir agregar amigos presionando Enter en el campo de texto
document.getElementById('amigo').addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        agregarAmigo();
    }
});
