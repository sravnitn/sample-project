import express from "express";

const app = express(); //creates the server application
const port = 3000; //setting port no
function greet(name: string): string { //ts function
  return `Hello ${name}`;
}
app.get("/", (req, res) => { //defines an Api endpoint
  const name = String(req.query.name ?? "").trim() || "there"; // retrieves the query parameter from the request 
  res.json({ message: greet(name) });
});

app.listen(port, () => {  //tells express to start accepting http requests
  console.log(`API running at http://localhost:${port}`);
});