import { useState } from 'react';

interface Item {
    id: number;
    name: string;
}

interface Props {
    sorting: 'ASC' | 'DESC';
    initialData: Item[];
}

export function Keys({ sorting, initialData }: Props) {
    const [items, setItems] = useState<Item[]>(initialData);
    const [editingId, setEditingId] = useState<number | null>(null);
    const [editValue, setEditValue] = useState<string>('');

    const sorted = [...items].sort((a, b) =>
        sorting === 'ASC' ? a.id - b.id : b.id - a.id,
    );

    const startEdit = (item: Item) => {
        setEditingId(item.id);
        setEditValue(item.name);
    };

    const saveEdit = (id: number) => {
        if (editValue.trim() === '') return;
        setItems(
            items.map((i) => (i.id === id ? { ...i, name: editValue } : i)),
        );
        setEditingId(null);
        setEditValue('');
    };

    const cancelEdit = () => {
        setEditingId(null);
        setEditValue('');
    };

    return (
        <ul>
            {sorted.map((item) => (
                <li key={item.id}>
                    {editingId === item.id ? (
                        <input
                            value={editValue}
                            onChange={(e) => setEditValue(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter') saveEdit(item.id);
                                if (e.key === 'Escape') cancelEdit();
                            }}
                            autoFocus
                        />
                    ) : (
                        <span onClick={() => startEdit(item)}>{item.name}</span>
                    )}
                </li>
            ))}
        </ul>
    );
}
