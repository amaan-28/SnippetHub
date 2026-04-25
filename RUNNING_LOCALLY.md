Run the Snippethub project locally (Windows PowerShell)

Prerequisites
- Node.js LTS installed (node and npm available in PATH). Recommended: download from https://nodejs.org/ or use nvm-windows.

Steps
1) Open PowerShell and change to the project directory:

```powershell
cd /d D:\Project\Snippet-Hub-main\Snippet-Hub-main
```

2) Check node and npm are installed:

```powershell
node --version
npm --version
```

3) Install dependencies:

```powershell
npm install
```

If you run into peer dependency errors, try:

```powershell
npm install --legacy-peer-deps
```

4) Start the dev server (project uses Next.js on port 4028):

```powershell
npm run dev
```

5) Open the site in your browser:

http://localhost:4028

Notes
- To run a production build:

```powershell
npm run build
npm run serve
```

- If port 4028 is occupied, set a different port before running dev:

```powershell
$env:PORT=3000
npm run dev
```

- If you prefer pnpm or yarn and have them installed, you can run `pnpm install` or `yarn` instead of `npm install`.

Troubleshooting
- "node / npm not recognized": install Node.js and re-open PowerShell.
- "Port already in use": either change the port or stop the process using that port (use `Get-Process -Id (Get-NetTCPConnection -LocalPort 4028).OwningProcess`).

If you paste any terminal output here, I can help debug further.