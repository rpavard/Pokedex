import React from 'react';
import PokemonList from './components/PokemonList';
import PokemonList from './components/PokemonList2';
import PokemonList from './components/PokemonList3';

function App()  {
	return (
		<div>
			<h1>mon pokedex react</h1>
			<h2> Liste des pokemon v1</h2>
			<PokemonList />
			<h2> Liste des pokemon v2</h2>
			<PokemonList2 />
			<h2>liste des pokemon v3</h2>
			<PokemonList3 />
		</div>
	);
}

export default App;
        
