import { useEffect, useState } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [text, setText] = useState('');
  const [items, setItems] = useState([]);
  const [editId, setEditId] = useState('');

  useEffect(() => {
    reload();
  }, []);

  function save(e) {
    e.preventDefault();
    if (editId) {
      axios.put(`http://localhost:5000/items/${editId}`, { name: text })
        .then(() => reload());
    } else {
      axios.post('http://localhost:5000/items', { name: text })
        .then(() => reload());
    }
  }

  function del(id) {
    axios.delete(`http://localhost:5000/items/${id}`)
      .then(() => reload());
  }

  function reload() {
    axios.get('http://localhost:5000/items')
      .then(res => {
        setItems(res.data);
        setText('');
        setEditId('');
      });
  }

  function edit(item) {
    setText(item.name);
    setEditId(item._id);
  }

  return (
    <div className="App">
      <h2>CRUD App</h2>
      <form onSubmit={save}>
        <input
          type="text"
          value={text}
          onChange={e => setText(e.target.value)}
          required
        />
        <button type="submit">{editId ? 'Update' : 'Add'}</button>
      </form>

      <ul>
        {items.map(i => (
          <li key={i._id}>
            {i.name}
            <button onClick={() => edit(i)}>✏️</button>
            <button onClick={() => del(i._id)}>🗑️</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
