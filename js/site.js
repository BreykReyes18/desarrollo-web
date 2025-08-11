class Country {
    constructor(pais) {
        this.flag = pais.flags.png;
        this.name = pais.name.common;
        this.region = pais.region;
    }
}

const getCountry = async (name) => {
    const uri = `https://restcountries.com/v3.1/name/${name}`;
    const resp = await fetch(uri);
    const data = await resp.json();

    let pais = new Country(data[0]);

    document.getElementById('pais_name').innerHTML = pais.name;
    document.getElementById('pais_flag').src = pais.flag;
    document.getElementById('pais_region').innerHTML = pais.region;

}
const $btn_search = document.getElementById('btn_search');
$btn_search.addEventListener('click', () => {
    getCountry(document.getElementById('pais_input').value);
});

getCountry('nicaragua');