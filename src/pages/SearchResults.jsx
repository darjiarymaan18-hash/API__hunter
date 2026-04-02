import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import api from '../services/api';
import Card from '../components/Card';
import { MESSAGES } from '../utils/constants';     

const SearchResults = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q');   
  
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!query) return;

    const fetchSearchResults = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await api.get(`/search/users?q=${query}`);
        setResults(response.data.items);
      } catch (err) {
        setError(MESSAGES.ERROR);
      } finally {
        setLoading(false);
      }
    };

    fetchSearchResults();
  }, [query]);

  if (loading) return <div className="loader">{MESSAGES.LOADING}</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="search-results-page" style={{ padding: '20px' }}>
      <h2>Search Results for: <span style={{ color: '#2563eb' }}>"{query}"</span></h2>
      
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '15px', marginTop: '20px' }}>
        {results.length > 0 ? (
          results.map((user) => (
            <Card key={user.id} item={user} />
          ))
        ) : (
          <p>{MESSAGES.NO_DATA}</p>
        )}     
      </div>
    </div>
  );
};

export default SearchResults;




