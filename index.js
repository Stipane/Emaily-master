const express = require('express');

const app = express();

app.get('/', (req, res) => {
  res.send(
    `<center><h1>Node with React: Full Stack Web Development (MERN)</h1></center>
    <div>
    <p>Udemy: Node with React: Full Stack Web Development</p>
    <p>Loc: L:\\mern\\node_with_react_fullstack_web_development</p>
    <div>`
  );
});

const PORT = process.env.PORT || 5000;
app.listen(PORT);
