import { useState } from 'react';
import './App.css';
import { v4 as uuidv4 } from 'uuid';
import Table from './Table';

function App() {
  const [formData, setFormData] = useState({ place: "", name: "", age: "" });
  const [data, setData] = useState([]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    setData((prev) => [...prev, { id: uuidv4(), ...formData }]);
  }

  const handleClear = () => {
    setData([]);
  }

  const handleDelete = (id) => {
    const updatedItems = data.filter((item) => {
      return item.id !== id;
    });
    setData(updatedItems);
  }

  return (
    <div className='container'>
      <h1>Add People to Table</h1>
      <p>Enter Place, Name, and Age, then click Add</p>
      <form className="formcontainer" onSubmit={handleSubmit}>
        <div className='inputcontainer'>
          <div className='forminput'>
            <label htmlFor='place'>Place</label>
            <input id='place' name='place' value={formData.place} onChange={handleChange} placeholder='e.g.Mumbai' />
          </div>
          <div className='forminput'>
            <label htmlFor='name'>Name</label>
            <input id='name' name='name' value={formData.name} onChange={handleChange} placeholder='e.g.Akash' />
          </div>
          <div className='forminput'>
            <label htmlFor='age'>Age</label>
            <input id='age' name='age' value={formData.age} onChange={handleChange} placeholder='e.g.24' />
          </div>
        </div>

        <div className='btncontainer'>
          <button type='submit'>Add</button>
          <button type='button' onClick={handleClear}>Clear</button>
        </div>
      </form>
      <Table data={data} handleDelete={handleDelete} />
    </div>
  );
}

export default App;
