import { useState } from 'react'
import './App.css'
import { Todo } from './projects/Todo/Todo';
import { TodoForm } from './projects/Todo/TodoForm';

export const App = () => {
  return (
    <>
     <section className='container'>
     <Todo/>
     <TodoForm/>
     </section>
    </>
  );
};
