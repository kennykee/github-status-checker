# 🔄 GitHub Status Checker by KennyKee.com

A simple app by **Kenny Kee** built with express.js to monitor GitHub repository status. Hosted on Digital Ocean with PM2 and deployed via GitHub Actions. Developed using modern JavaScript (ES6) with jQuery, leveraging smart development workflows to enhance code quality and efficiency.

- **GitHub Link:** [GitHub Status Checker](https://github.com/kennykee/github-status-checker)
- **Demo:** [githubstatus.kennykee.com](https://githubstatus.kennykee.com/)

![Game Screenshot](./public/images/screenshot.jpg)

## ✔️ Features

- Fetches GitHub repository status via githubstatus.com API via a polling daemon.
- Stores status data in a database using Sequelize.
- Provides a simple webpage to display repository status.

## 📦 Built With

- Node.js v22+
- Express.js
- npm
- MySQL database
- JavaScript
- CSS

## 👍 Choice of Technology:
Node.js with Express was selected over Python Flask to unify frontend and backend development in JavaScript, reducing context switching and speeding up delivery. This approach maximizes efficiency and business value while keeping the tech stack lean.

## 🔧 Installation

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

## ⚙️ Configuration

Update your database settings in `.env`

## 🌐 Usage

Navigate to http://localhost:4000 to view the app

## 🧾 License

This project is licensed under the MIT License.  
See the [`LICENSE`](./LICENSE) file for full details.

