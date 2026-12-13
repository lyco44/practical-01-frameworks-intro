import { useState } from 'react';

export default function App() {
  const [count, setCount] = useState(0);

  return (
    <main className="demo">
      <h1>Привіт, світ! Це React</h1>
      <p>Виконав: <strong>Штикер Міхаіл Андрійович, група КН 3\1</strong></p>
      <button type="button" onClick={() => setCount((value) => value + 1)}>
        Кліків: {count}
      </button>
    </main>
  );
}
