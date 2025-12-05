import React from 'react';
import pokemon from '../src/datas/PokemonList.json'; // import du fichier json

const PokemonList = () => {
	return(
	<div>
	  <ul>
		{pokemonList.map((pokemon, index) => (
			<li key={index}>
				{pokemon.name} = type : {pokemon.type}
			</li>
		))}
		</ul>
		</div>
	);
};

export default PokemonList;
