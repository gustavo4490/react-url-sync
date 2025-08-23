import React from 'react';
import { useUrlState } from './lib'; // We import the hook from our entry file

function App() {
    // We use the hook for a search field
    const [searchTerm, setSearchTerm] = useUrlState('q', '');

    // We test it with a number
    const [page, setPage] = useUrlState('page', 1);

    return (
        <div style={{ fontFamily: 'sans-serif', padding: '20px' }}>
            <h1>`useUrlState` Hook Test</h1>

            <hr />

            <h2>Test with String:</h2>
            <p>Type in the input below and watch the URL. The "q" parameter should change.</p>
            <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search..."
                style={{ fontSize: '1.2rem', padding: '5px' }}
            />
            <p>Current value: <strong>{searchTerm}</strong></p>

            <hr />

            <h2>Test with Number:</h2>
            <p>Use the buttons and watch the "page" parameter in the URL.</p>
            <button onClick={() => setPage(page - 1)}>Previous</button>
            <strong style={{ margin: '0 15px', fontSize: '1.5rem' }}>{page}</strong>
            <button onClick={() => setPage(page + 1)}>Next</button>
        </div>
    );
}

export default App;