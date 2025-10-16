const express = require('express');
const app = express();
const cors = require('cors');

const apiRoute = require('./src/routes/api');
const bodyParser = require('body-parser');

const port = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.json());
app.use(express.json());

app.use('/v1', apiRoute);

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});