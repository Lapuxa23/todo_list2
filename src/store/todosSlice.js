import { createSlice, nanoid } from '@reduxjs/toolkit'

const todosSlice = createSlice({
    name: 'todos',
    initialState: [],
    reducers: {
        addTodo: {
            reducer(state, action) {
                state.push(action.payload)
            },
            prepare(text) {
                return {
                    payload: {
                        id: nanoid(),
                        text,
                        isCompleted: false,
                    },
                }
            },
        },
        removeTodo(state, action) {
            return state.filter(todo => todo.id !== action.payload)
        },
        toggleTodo(state, action) {
            const todo = state.find(todo => todo.id === action.payload)
            if (todo) todo.isCompleted = !todo.isCompleted
        },
    },
})

export const { addTodo, removeTodo, toggleTodo } = todosSlice.actions
export default todosSlice.reducer
