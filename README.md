# 🔄 GitHub Status Checker by KennyKee.com

A simple app by **Kenny Kee** built with express.js to monitor GitHub repository status.

- **GitHub Link:** [GitHub Status Checker](https://github.com/kennykee/github-status-checker)
- **Demo:** [githubstatus.kennykee.com](https://githubstatus.kennykee.com/)

![Game Screenshot](./assets/images/MSS_5.png) <!-- Replace with actual path or GitHub-hosted URL -->

## Features

- Fetches GitHub repository status via githubstatus.com API via a polling daemon.
- Stores status data in a database using Sequelize.
- Provides a simple webpage to display repository status.

## Prerequisites

- Node.js v22+
- npm
- MySQL database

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

- Navigate to http://localhost:4000 to view the app

---

## License

MIT © Kenny Kee
