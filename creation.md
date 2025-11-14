color a
cls
@echo off
Creating Files ....
type nul > app.js
echo const express = require('express'); const app = express(); const bodyParser = require('body-parser'); const cors = require('cors'); const path = require('path'); const port = process.env.PORT || 3000; const rootPath = process.cwd(); app.use(cors()); app.use(bodyParser.json()); app.use(express.static(path.join(rootPath, 'public'))); app.use(express.static(path.join(rootPath, 'public', 'css'))); app.use(express.static(path.join(rootPath, 'src'))); app.get('/', (req, res) => {   res.sendFile(path.join(rootPath, 'views', 'index.html')); }); app.listen(port, () => {   console.log(`Server is running on port ${port}`); }); module.exports = app; > app.js
mkdir src, views, public, api
cd public
mkdir css, js, static
cd ../
cd views
type nul > index.html
echo Era Engines Modules > index.html
cd../
cd api
type nul > index.ts
echo const app = require('../app'); module.exports = app; > index.ts
cd ../
type nul > .gitignore
echo # See https://help.github.com/articles/ignoring-files/ for more about ignoring files. # dependencies /node_modules /.pnp .pnp.* .yarn/* !.yarn/patches !.yarn/plugins !.yarn/releases !.yarn/versions # testing /coverage # next.js /.next/ /out/ # production /build # misc .DS_Store *.pem # debug npm-debug.log* yarn-debug.log* yarn-error.log* .pnpm-debug.log* # env files (can opt-in for committing if needed) .env* # vercel .vercel # typescript *.tsbuildinfo next-env.d.ts  > .gitignore
cls
ECHO # Files Created Successfully with exit code [0] ....
pause