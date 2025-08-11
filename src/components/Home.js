import { useState } from 'react';
import useFetch from '../hooks/useFetchMusic';
import SearchBar from '../components/SearchBar';
import SearchResults from './SearchResults';
import { HomeContainer, Title, Message } from './Home.styles';
import { API_BASE_URL } from '../api/constants';

function Home() {
  const [searchTerm, setSearchTerm] = useState('');
  const url = searchTerm ? `${API_BASE_URL}/search.php?s=${encodeURIComponent(searchTerm)}` : null;
  const { data, loading, error } = useFetch(url);

  const handleSearch = (term) => {
    setSearchTerm(term);
  };

  return (
    <HomeContainer>
      <Title>Buscador de Música</Title>
      <SearchBar onSearch={handleSearch} />
      {loading && searchTerm && <Message>Cargando...</Message>}
      {error && <Message error>Error: {error.message}</Message>}
      {/* Se renderiza SearchResults cuando la búsqueda se ha realizado (hay un searchTerm) y no hay carga ni error.
          El propio componente SearchResults se encarga de mostrar si hay resultados o no. */}
      {!loading && !error && searchTerm && <SearchResults artists={data?.artists} searchTerm={searchTerm} />}
    </HomeContainer>
  );
}

export default Home;