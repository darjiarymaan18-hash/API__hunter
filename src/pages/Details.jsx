import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import useFetch from '../hooks/useFetch';
import { MESSAGES } from '../utils/constants';
     
const Details = () => {
  const { username } = useParams(); 
  const navigate = useNavigate();
  

  const { data: user, loading, error } = useFetch(`/users/${username}`);

  if (loading) return <div className="loader">{MESSAGES.LOADING}</div>;
  if (error) return <div className="error">{MESSAGES.ERROR}</div>;
  if (!user) return <p>{MESSAGES.NO_DATA}</p>;

  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}>

      <button 
        onClick={() => navigate(-1)} 
        style={{ marginBottom: '20px', cursor: 'pointer' }}
      >
        ← Back
      </button>

      <div style={{ 
        border: '1px solid #ddd', 
        padding: '30px', 
        borderRadius: '12px', 
        textAlign: 'center',
        boxShadow: '0 4px 6px rgba(0,0,0,0.1)' 
      }}>
        <img 
          src={user.avatar_url} 
          alt={user.login} 
          style={{ width: '150px', borderRadius: '50%', marginBottom: '15px' }} 
        />
        <h1>{user.name || user.login}</h1>
        <p style={{ color: '#666' }}>{user.bio || "No bio available"}</p>
        
        <div style={{ display: 'flex', justifyContent: 'space-around', marginTop: '20px' }}>
          <div>
            <strong>Followers</strong>
            <p>{user.followers}</p>
          </div>
          <div>
            <strong>Following</strong>
            <p>{user.following}</p>
          </div>
          <div>
            <strong>Repos</strong>
            <p>{user.public_repos}</p>
          </div>
        </div>

        <div style={{ marginTop: '20px' }}>
          <a 
            href={user.html_url} 
            target="_blank"       
            rel="noreferrer"
            style={{ 
              display: 'inline-block', 
              padding: '10px 20px', 
              backgroundColor: '#2563eb', 
              color: '#fff', 
              textDecoration: 'none', 
              borderRadius: '5px' 
            }}
          >
            Visit GitHub Profile
          </a>
        </div>
      </div>
    </div>
  );
};

export default Details;




