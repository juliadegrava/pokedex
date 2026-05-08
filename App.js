import React, { useState } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  TextInput, 
  TouchableOpacity, 
  Image, 
  ActivityIndicator, 
  Keyboard 
} from 'react-native';

export default function App() {
  const [pokemonNome, setpokemonNome] = useState('');
  const [pokemonData, setPokemonData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchPokemon = async () => {
    if (!pokemonNome) return;

    setLoading(true);
    setError(null);
    setPokemonData(null);
    Keyboard.dismiss();

    try {
      const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonNome.toLowerCase()}`);
      
      if (!response.ok) {
        throw new Error('Pokémon não encontrado `(*>﹏<*)′');
      }

      const data = await response.json();
      setPokemonData(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Achador de Pokémon (。・ω・。)</Text>
      
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.input}
          placeholder="Digite o nome do Pokémon ( •̀ ω •́ )✧"
          value={pokemonNome}
          onChangeText={setpokemonNome}
          autoCapitalize="none"
        />
        <TouchableOpacity style={styles.button} onPress={fetchPokemon}>
          <Text style={styles.buttonText}>Buscar</Text>
        </TouchableOpacity>
      </View>

      {loading && <ActivityIndicator size="large" color="#ef5350" />}

      {error && <Text style={styles.errorText}>{error}</Text>}

      {pokemonData && (
        <View style={styles.card}>
          <Image 
            style={styles.image} 
            source={{ uri: pokemonData.sprites.front_default }} 
          />
          <Text style={styles.name}>{pokemonData.name.toUpperCase()}</Text>
          
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Altura: </Text>
            <Text>{pokemonData.height / 10} m</Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Peso: </Text>
            <Text>{pokemonData.weight / 10} kg</Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Tipo: </Text>
            <Text>{pokemonData.types.map(t => t.type.name).join(', ')}</Text>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    alignItems: 'center',
    paddingTop: 60,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#ef5350',
    marginBottom: 20,
  },
  searchContainer: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  input: {
    color: '#acacac',
    flex: 1,
    width: 300,
    height: 50,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 15,
    backgroundColor: '#fff',
  },
  button: {
    backgroundColor: '#ef5350',
    marginLeft: 10,
    paddingHorizontal: 20,
    justifyContent: 'center',
    borderRadius: 8,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 20,
    alignItems: 'center',
    width: '100%',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  image: {
    width: 150,
    height: 150,
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    marginVertical: 10,
    color: '#333',
  },
  infoRow: {
    flexDirection: 'row',
    marginVertical: 5,
  },
  infoLabel: {
    fontWeight: 'bold',
    color: '#555',
  },
  errorText: {
    color: 'red',
    marginTop: 10,
  },
});