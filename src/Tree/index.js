import React from 'react';
import Branch from './Branch';
import './tree.css';

const Tree = ({ data, onAdd, onDelete }) => {
    return (
        <div className="tree-container">
            {data.map((item) => (
                <Branch key={item.name} item={item} level={0} onAdd={onAdd} onDelete={onDelete} />
            ))}
        </div>
    );
};

export default Tree;
