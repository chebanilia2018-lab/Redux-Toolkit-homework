import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { loadUserById, changeUserName } from '../features/profile/profileSlice';

export default function UserCard() {
  const [input, setInput] = useState('');

  const dispatch = useDispatch();

  const { user, loading, error } = useSelector(
    (state) => state.profile
  );

  const handleLoad = () => {
    const id = Number(input);

    if (!id || id < 1 || id > 10) return;

    dispatch(loadUserById(id));
  };

  return (
    <div>
      <h2>User Finder</h2>

      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter user id"
        type="number"
      />

      <button onClick={handleLoad}>Load user</button>

      {user && (
        <button
          onClick={() => dispatch(changeUserName('Updated Name'))}
        >
          Change name
        </button>
      )}

      {loading && <p>Loading...</p>}

      {error && <p style={{ color: 'red' }}>{error}</p>}

      {user && (
        <div style={{ marginTop: '20px' }}>
          <p>ID: {user.id}</p>
          <p>Name: {user.name}</p>
          <p>Username: {user.username}</p>
          <p>Email: {user.email}</p>
        </div>
      )}
    </div>
  );
}