// 1. Sélectionner les éléments
const toggleBtn = document.getElementById('toggle-btn');
const body = document.body;

// 2. Vérifier si l'utilisateur a une préférence enregistrée
const savedTheme = localStorage.getItem('theme');

// Si le thème sauvegardé est 'dark', on l'applique tout de suite
if (savedTheme === 'dark') {
    body.classList.add('dark-mode');
    toggleBtn.textContent = '☀️ Mode Clair';
}

// 3. Ajouter l'événement "clic" sur le bouton
toggleBtn.addEventListener('click', () => {
    // Ajouter ou enlever la classe 'dark-mode'
    body.classList.toggle('dark-mode');

    // Mettre à jour le texte du bouton et sauvegarder le choix
    if (body.classList.contains('dark-mode')) {
        toggleBtn.textContent = '☀️ Mode Clair';
        localStorage.setItem('theme', 'dark'); // On sauvegarde 'dark' dans le navigateur
    } else {
        toggleBtn.textContent = '🌙 Mode Sombre';
        localStorage.setItem('theme', 'light'); // On sauvegarde 'light'
    }
});