document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('submitbutton').addEventListener('click', () => {
        const form = document.getElementById('formfeltoltes');
        const formData = new FormData(form);

        postMethodFetch('/api/feltoltes', formData)
        .then(response => {
            console.log('Sikeres POST kérés:', response);
            alert('Kaja sikeresen feltöltve!');
        })
        .catch(error => {
            console.error('Hiba a POST kérés során:', error.message);
            alert('Hiba történt a kaja feltöltése során.');
        });
    });

});
const postMethodFetch = async (url, data) => {
    try {
        const response = await fetch(url, {
            method: 'POST',
            body: data
        });
        return await response.json();
    } catch (error) {
        console.error('Hiba a POST kérés során:', error);
        throw error;
    }
};