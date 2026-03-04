document.addEventListener('DOMContentLoaded', () => {
    tablebody = document.querySelector('#tablebody');
    getMethodFetch('http://127.0.0.1:3000/api/kajaklekeres')
    .then((data) => {
        console.log(data);
        let goyim = document.getElementById('tablebody');
        data.results.forEach(element => {
            let row = document.createElement('tr');
            let column1 = document.createElement('td');
            column1.innerHTML = element.nev;
            let column2 = document.createElement('td');
            column2.innerHTML = element.ar;
            let column3 = document.createElement('td');
            column3.innerHTML = element.finomsag;
            let column4 = document.createElement('td');
            column4.innerHTML = element.lejarat;
            let column5 = document.createElement('td');
            column5.innerHTML = element.mennyiseg;

            row.appendChild(column1);
            row.appendChild(column2);
            row.appendChild(column3);
            row.appendChild(column4);
            row.appendChild(column5);
            goyim.appendChild(row);
        });
            

    
    })
    .catch(error => {
    console.error('Hiba a GET kérés során:', error);
    });

});


const getMethodFetch = async (url) => {
    try {
        const response = await fetch(url);
        return await response.json();
    }  catch (error) {
        console.error('Hiba a GET kérés során:', error);
        throw error;
    };
};
