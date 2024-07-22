import React, { useState } from 'react';
import './Node.css';

const Node = ({ item, hasChildren, level, onToggle, onAdd, onDelete, selected }) => {
    const [showForm, setShowForm] = useState(false);
    const [newName, setNewName] = useState('');
    const [newType, setNewType] = useState('DIRECTORY');

    const type = item.type === 'DIRECTORY' ? 'Folder' : 'File';
    const arrowClass = selected ? 'arrow down' : 'arrow';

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

    const handleCancelClick = () => {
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
        <div className="node-container" style={{ paddingLeft: `${level * 16}px` }}>
            <div className="node-content" onClick={onToggle}>
                <span className={arrowClass}>▶</span>
                <span className="name-type" data-type={`(${type})`}>{item.name}</span>
            </div>
            <div className="node-buttons">
                {item.type === 'DIRECTORY' && <button onClick={handleAddClick}>+</button>}
                <button onClick={handleDeleteClick}>-</button>
            </div>
            {showForm && (
                <form className="add-form" onSubmit={handleFormSubmit}>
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
                    <button type="submit" className='but'>Add</button>
                    <button type="button" className='but' onClick={handleCancelClick}>Cancel</button>
                </form>
            )}
        </div>
    );
};

export default Node;
