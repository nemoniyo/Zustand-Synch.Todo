import { create } from "zustand";

export const useTodo = create((set, get) => ({
    data: [
        { id: 1, name: "Nemon", status: true, age: 18 },
        { id: 2, name: "Ali", status: false, age: 17 },
        { id: 3, name: "Said", status: false, age: 18 },
    ],
    addUser: (user) => set((state) => ({ data: [...state.data, user] })),
    editUser: (user) =>
        set((state) => ({
            data: state.data.map((e) => (e.id == user.id ? user : e)),
        })),
    showData: (id) => get().data.find((e) => e.id == id),
    deleteUser: (id) =>
        set((state) => ({
            data: state.data.filter((e) => e.id !== id),
        })),
}));
