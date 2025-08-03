import React, {use, useEffect, useState} from 'react';
import './Home.css';


const Home = ( {}) => {
  const [name, setName] = useState('');

    useEffect(() => {
    const user = JSON.parse(localStorage.getItem('user'));
    const email = user?.email;

    if (email) {
      fetch(`http://localhost:5001/username?email=${email}`)
        .then(res => res.json())
        .then(data => {
          if (data.name) {
            setName(data.name);
          }
        })
        .catch(() => {
          console.error('Failed to fetch user name');
        });
    }
  }, []);

  return (
    <div className="home-container">
      <h1>Welcome, {name ? name :'user'}!</h1>
      <p>You have successfully signed up.</p>
      <table className="user-table">
        <thead>
          <tr>
            <th>Name</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>{name}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default Home;
