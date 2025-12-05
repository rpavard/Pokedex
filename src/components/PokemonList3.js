import React from 'react';
import Pokemons from '../data/pokemonList.json'; // import direct du fichier JSON

const PokemonList = () => (
	return (
		<div>
			<ul>
			{pokemons.map((pokemon, index) => (
			<li key={index}>
			{pokemon.name} = Type : {pokemon.type}
			</li>
		))}
	</ul>
	</div>
);
}:

export default PokemonList;
