backend

Make sure you are at backend folder
npm init -y // creates package.json in backend folder
we need to install express, mongoose
express - express is node.js framework . easy servers, manage http request, route
mongoose - library which connect node.js to mongodb. easy data models define.

cors
cors - middleware which allows frontend to access backend api from different origin.
dotenv - library , loads variable from .env file this keeps sensitive info safe. while deploying on github this will be ignored inorder to keep the sensitive info like username, passwords safe.
nodemon - tool , automatically restarts node.js server whenever backend code change.
