class PokemonBaseError extends Error {
    constructor(message){
        super(message);
        this.name = this.constructor.name;
    }
}

class HTTPError extends PokemonBaseError {
    constructor(response) {
        super(`HTTP Error: ${response.status}`);
    }
}


async function searchPokemon(name) {
        const responce = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);
        if(!responce.ok) {
            throw new HTTPError(responce);
        }
        const data = await responce.json();
        console.log(data);
        return data;
}

const searchBtn = document.querySelector('.search__btn');
const input = document.querySelector('#search');
const stats = document.querySelector('.pokemon__stats');
const pokemonImg = document.querySelector('.pokemon__img');
const pokemonWeight = document.querySelector('.pokemon__weight');
const pokemonHeight = document.querySelector('.pokemon__height');
const pokemonId = document.querySelector('.pokemon__id');
const pokemonTypes = document.querySelector('.pokemon__types');
const pokemonName = document.querySelector('.pokemon__name');
const pokemonCard = document.querySelector('.pokemon-card');
const searchErr = document.querySelector('.search__error');


searchBtn.addEventListener('click', async ()=> {
    if(!input.value.trim()) return;
    try {
        const pokemon = await searchPokemon(input.value);
        pokemonCard.classList.add('active');
        searchErr.textContent = '';
        pokemonImg.src = pokemon.sprites.front_default;
        pokemonName.textContent = pokemon.name;
        pokemonWeight.textContent = `${(pokemon.weight / 10)} кг`;
        pokemonHeight.textContent = `${pokemon.height / 10} м`;
        pokemonId.textContent = `#${pokemon.id}`;
        let types = [];
        for(let elem of pokemon.types) {
            types.push(elem.type.name);
        }
        pokemonTypes.textContent = types.join(', ');
    } catch(err) {
        pokemonCard.classList.remove('active');
        searchErr.textContent = 'Pokemon not found...';
    };
});
