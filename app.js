const express = require("express");
const mysql = require("mysql2");

const app = express();
app.use(express.json());

// DB connection
const db = mysql.createConnection({
  host: "localhost",        // change for RDS later
  user: "root",
  password: "password",     // change this
  database: "contact_db"
});

db.connect(err => {
  if (err) {
    console.error("DB connection failed:", err);
    return;
  }
  console.log("Connected to DB");
});

// CREATE Contact
app.post("/contacts", (req, res) => {
  const { name, phone, email } = req.body;

  const sql = "INSERT INTO contacts (name, phone, email) VALUES (?, ?, ?)";
  db.query(sql, [name, phone, email], (err, result) => {
    if (err) throw err;
    res.send("Contact Added");
  });
});

// READ All Contacts
app.get("/contacts", (req, res) => {
  db.query("SELECT * FROM contacts", (err, results) => {
    if (err) throw err;
    res.json(results);
  });
});

// READ Single Contact
app.get("/contacts/:id", (req, res) => {
  db.query("SELECT * FROM contacts WHERE id = ?", [req.params.id], (err, result) => {
    if (err) throw err;
    res.json(result);
  });
});

// UPDATE Contact
app.put("/contacts/:id", (req, res) => {
  const { name, phone, email } = req.body;

  const sql = "UPDATE contacts SET name=?, phone=?, email=? WHERE id=?";
  db.query(sql, [name, phone, email, req.params.id], (err) => {
    if (err) throw err;
    res.send("Contact Updated");
  });
});

// DELETE Contact
app.delete("/contacts/:id", (req, res) => {
  db.query("DELETE FROM contacts WHERE id=?", [req.params.id], (err) => {
    if (err) throw err;
    res.send("Contact Deleted");
  });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});