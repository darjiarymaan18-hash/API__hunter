import useFetch from '../hooks/useFetch';
import Card from '../components/Card';


const Home = () => {
  const { data, loading, error } = useFetch('/users');

  if (loading) return <p className="loading">Loading...</p>;
  if (error) return <p className="error">Error: {error}</p>;

  return (
    <div>
      <h1>API Hunter - Users List</h1>
      
      <div className="user-grid">
        {data && data.map((user) => (
          <Card key={user.id} item={user} />
        ))}
      </div>
    </div>
  );
};

export default Home;





