const searchBtn = document.getElementById('searchBtn');
const searchInput = document.getElementById('searchInput');
const pokemonContainer = document.getElementById('pokemonContainer');

// Fetch and display a Pokémon
const getPokemon = async (query) => {
  try {
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${query.toLowerCase()}`);
    if (!response.ok) {
      throw new Error("Pokémon not found.");
    }

    const data = await response.json();
    displayPokemon(data);
  } catch (error) {
    pokemonContainer.innerHTML = `<p class="error">${error.message}</p>`;
  }
};

// Display Pokémon card
const displayPokemon = (pokemon) => {
  const { name, sprites, types } = pokemon;

  const typeList = types.map(t => t.type.name).join(', ');

  pokemonContainer.innerHTML = `
    <div class="pokemon-card">
      <img src="${sprites.front_default}" alt="${name}" />
      <h2>${name.charAt(0).toUpperCase() + name.slice(1)}</h2>
      <p>Type: ${typeList}</p>
    </div>
  `;
};

// Event listener
searchBtn.addEventListener('click', () => {
  const query = searchInput.value.trim();
  if (query !== '') {
    getPokemon(query);
  }
});
