# GitHub Status Checker

A simple Node.js app by **Kenny Kee** to monitor GitHub repository status.

## Features

- Fetches GitHub repository information
- Stores status data in a database using Sequelize
- Provides a simple API to query repository status

---

## Prerequisites

- Node.js v22+
- npm
- MySQL database

---

## Installation

1. **Clone the repository**

```bash
git clone https://github.com/kennykee/github-status-checker.git
cd github-status-checker
```

2. **Install dependencies**

```bash
npm install
```

3. **Run database migrations**

```bash
npx sequelize db:migrate
```

4. **Start the app**

```bash
npm run start
```

---

## Configuration

- Update your database settings in `.env`

---

## Usage

- Navigate to http://localhost:3000 to view the app

---

## License

MIT © Kenny Kee
