# @hunab/react-url-sync

[![npm version](https://img.shields.io/npm/v/@hunab/react-url-sync.svg?style=flat-square)](https://www.npmjs.com/package/@hunab/react-url-sync)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](./LICENSE)

> A simple React hook to synchronize component state with URL query parameters.

<br>
<p align="center">
  <img src="./assets/demo.gif" alt="useUrlState hook demo showing URL changing" width="600" />
</p>

---

## ✨ Features
- 🔗 Synchronize state with URL query parameters.
- 🎣 Easy-to-use React hook API.
- ⚡ Zero dependencies (only React).
- 📦 Lightweight and tree-shakeable.

---

## 📦 Installation
```bash
npm install @hunab/react-url-sync
# or
yarn add @hunab/react-url-sync
# or
pnpm add @hunab/react-url-sync
```

---

## 🚀 Usage

Here's a simple example of how to sync a search input with the URL:

```jsx
import React from 'react';
import { useUrlState } from '@hunab/react-url-sync';

function SearchComponent() {
  // The 'searchTerm' state will be synced with the 'q' parameter in the URL
  const [searchTerm, setSearchTerm] = useUrlState('q', '');

  return (
    <input
      type="text"
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
      placeholder="Search..."
    />
  );
}
```

---

## 🛠 API

### `useUrlState(key: string, defaultValue: T)`
- **key**: The name of the query parameter in the URL.
- **defaultValue**: Default state value when the parameter is missing.

**Returns**
```ts
[T, React.Dispatch<React.SetStateAction<T>>]
```

---

## 📖 Examples

### Multiple parameters
```jsx
const [page, setPage] = useUrlState('page', 1);
const [filter, setFilter] = useUrlState('filter', 'all');
```

---

## 🤝 Contributing

Contributions, issues and feature requests are welcome!  
Feel free to check the [issues page](https://github.com/gustavo4490/react-url-sync/issues).

---

## 📄 License

This project is licensed under the [MIT License](./LICENSE).