import React from 'react';
import UserForm from './UserForm';

function App() {
  return (
    <div className="min-h-screen bg-dark-bg text-gray-100 flex flex-col items-center p-6 lg:p-12 selection:bg-primary-accent selection:text-white">
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none flex justify-center">
        <div className="w-[800px] h-[400px] bg-primary-accent/10 blur-[120px] rounded-full translate-y-[-50%]"></div>
      </div>
      
      <header className="text-center mb-12 mt-8 z-10">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4 drop-shadow-md">React <span className="text-primary-accent drop-shadow-lg">useState</span> Lab</h1>
        <p className="text-gray-400 text-lg font-medium">Managing a single state object for a form</p>
      </header>
      
      <main className="w-full z-10 drop-shadow-2xl">
        <UserForm />
      </main>
    </div>
  );
}

export default App;
