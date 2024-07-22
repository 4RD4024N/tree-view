import React from 'react';
import Branch from './Branch';

const Tree = ({ data, onAdd, onDelete }) => {
    return (
        <div>
            {data.map((item) => (
                <Branch key={item.name} item={item} level={0} onAdd={onAdd} onDelete={onDelete} />
            ))}
        </div>
    );
};

export default Tree;
