import React, { useState } from 'react';
import Node from './Node';
import './branch.css';

const Branch = ({ item, level, onAdd, onDelete }) => {
    const [selected, setSelected] = useState(false);
    const hasChildren = item.children && item.children.length !== 0;

    const renderBranches = () => {
        if (hasChildren) {
            const newLevel = level + 1;
            return item.children.map((child) => (
                <Branch key={child.name} item={child} level={newLevel} onAdd={onAdd} onDelete={onDelete} />
            ));
        }
        return null;
    };

    const toggleSelected = () => {
        setSelected((prev) => !prev);
    };

    return (
        <div className="branch-container">
            <Node
                item={item}
                selected={selected}
                hasChildren={hasChildren}
                level={level}
                onToggle={toggleSelected}
                onAdd={onAdd}
                onDelete={onDelete}
            />
            {selected && renderBranches()}
        </div>
    );
};

export default Branch;
