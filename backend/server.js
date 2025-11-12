const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express(); 

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "", 
    database: "employee_db",
  });
  
  db.connect((err) => {
    if (err) {
      console.error("Database connection failed: " + err.stack);
      return;
    }
    console.log("Connected to database.");
  });

  
  
app.get("/employees", (req, res) => {
    db.query("SELECT * FROM employees", (err, result) => {
      if (err) return res.status(500).send(err);
      res.json(result);
    });
  });
  
  
  app.post("/employees", (req, res) => {
    const { name, email, salary, tenure } = req.body;
    db.query(
      "INSERT INTO employees (name, email, salary, tenure) VALUES (?, ?, ?, ?)",
      [name, email, salary, tenure],
      (err, result) => {
        if (err) return res.status(500).send(err);
        res.status(201).send("Employee added");
      }
    );
  });
  
  
  app.put("/employees/:id", (req, res) => {
    const { name, email, salary, tenure } = req.body;
    const { id } = req.params;
    db.query(
      "UPDATE employees SET name = ?, email = ?, salary = ?, tenure = ? WHERE id = ?",
      [name, email, salary, tenure, id],
      (err) => {
        if (err) return res.status(500).send(err);
        res.sendStatus(200);
      }
    );
  });
  

  app.delete("/employees/:id", (req, res) => {
    const { id } = req.params;
    db.query("DELETE FROM employees WHERE id = ?", [id], (err) => {
      if (err) return res.status(500).send(err);
      res.sendStatus(200);
    });
  });
  
  app.listen(5000, () => {
    console.log("Server running on port 5000");
  });
  

