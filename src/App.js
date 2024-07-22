import React, { useState } from 'react';
import './App.css';
import Tree from './Tree';
import { DATA } from './constant'; // assuming you save the data in a separate file called 'data.js'

function App() {
    const [data, setData] = useState(DATA);

    const handleAdd = (parent, name, type) => {
        const addItem = (items) => {
            return items.map(item => {
                if (item === parent) {
                    const newItem = {
                        name: name,
                        type: type,
                        size: 0,
                        children: type === 'DIRECTORY' ? [] : undefined
                    };
                    return {
                        ...item,
                        children: item.children ? [...item.children, newItem] : [newItem]
                    };
                }
                if (item.children) {
                    return {
                        ...item,
                        children: addItem(item.children)
                    };
                }
                return item;
            });
        };

        setData(addItem(data));
    };

    const handleDelete = (target) => {
        const deleteItem = (items) => {
            return items.filter(item => item !== target).map(item => {
                if (item.children) {
                    return {
                        ...item,
                        children: deleteItem(item.children)
                    };
                }
                return item;
            });
        };

        setData(deleteItem(data));
    };

    return (
        <div className="App">
            <Tree data={data} onAdd={handleAdd} onDelete={handleDelete} />
        </div>
    );
}

export default App;
