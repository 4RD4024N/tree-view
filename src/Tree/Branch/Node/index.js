import React, { useState } from 'react';

const Node = ({ item, hasChildren, level, onToggle, onAdd, onDelete, selected }) => {
    const [showForm, setShowForm] = useState(false);
    const [newName, setNewName] = useState('');
    const [newType, setNewType] = useState('DIRECTORY');

    const type = item.type === 'DIRECTORY' ? 'Folder' : 'File';
    const arrow = hasChildren ? (selected ? '▼' : '▶') : '';

    const handleAddClick = () => {
        setShowForm(true);
    };

    const handleFormSubmit = (e) => {
        e.preventDefault();
        onAdd(item, newName, newType);
        setShowForm(false);
        setNewName('');
        setNewType('DIRECTORY');
    };

    const handleDeleteClick = () => {
        if (item.type === 'DIRECTORY' && item.children && item.children.length > 0) {
            alert('Cannot delete non-empty folder.');
        } else {
            onDelete(item);
        }
    };

    return (
        <div style={{ paddingLeft: `${level * 16}px`, display: 'flex', alignItems: 'center' }}>
            <span onClick={onToggle} style={{ cursor: 'pointer', marginRight: '8px' }}>{arrow}</span>
            {item.name} ({type})
            <button onClick={handleAddClick} style={{ marginLeft: '8px' }}>+</button>
            <button onClick={handleDeleteClick} style={{ marginLeft: '8px' }}>-</button>
            {showForm && (
                <form onSubmit={handleFormSubmit} style={{ marginLeft: '8px' }}>
                    <input
                        type="text"
                        value={newName}
                        onChange={(e) => setNewName(e.target.value)}
                        placeholder="Name"
                        required
                    />
                    <select value={newType} onChange={(e) => setNewType(e.target.value)}>
                        <option value="DIRECTORY">Folder</option>
                        <option value="FILE">File</option>
                    </select>
                    <button type="submit">Add</button>
                </form>
            )}
        </div>
    );
};

export default Node;
