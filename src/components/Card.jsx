const Card = ({ item }) => {  
  return (
    
    <div className="user-box">
      <h3>{item.login || item.name}</h3>
      <a href={item.html_url} target="_blank" rel="noreferrer" className="view-profile-btn">
        View Profile
      </a>
    </div>
  );
};

export default Card;



