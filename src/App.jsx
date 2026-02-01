import { useDispatch, useSelector } from 'react-redux'
import { addTodo, removeTodo, toggleTodo } from './store/todosSlice'
import { useState } from 'react'

export default function App() {
    const todos = useSelector(state => state.todos)
    const dispatch = useDispatch()
    const [text, setText] = useState('')

    const handleAdd = () => {
        if (text.trim()) {
            dispatch(addTodo(text))
            setText('')
        }
    }

    return (
        <div style={{ padding: 20 }}>
            <h1>Todo List</h1>

            <input
                value={text}
                onChange={e => setText(e.target.value)}
                placeholder="Новая задача"
            />
            <button onClick={handleAdd}>Добавить</button>

            <ul>
                {todos.map(todo => (
                    <li key={todo.id}>
            <span
                onClick={() => dispatch(toggleTodo(todo.id))}
                style={{
                    cursor: 'pointer',
                    textDecoration: todo.isCompleted ? 'line-through' : 'none',
                }}
            >
              {todo.text}
            </span>
                        <button onClick={() => dispatch(removeTodo(todo.id))}>
                            ❌
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    )
}
