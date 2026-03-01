// load modules
const express = require("express");
const nedb = require("nedb-promises");

// init express
const app = express();


const db = nedb.create("hits.jsonl");


app.use(express.static("public"));


app.get("/hits/:pageID", (req, res) => {
  const pageID = req.params.pageID;


  db.findOne({ pageID: pageID }).then(doc => {
    if (doc) {
      const newHits = doc.hits + 1;

      db.updateOne(
        { pageID: pageID },
        { $set: { hits: newHits } }
      ).then(() => {
        res.json({ pageID: pageID, hits: newHits });
      });

    } else {
      db.updateOne(
        { pageID: pageID },
        { $set: { pageID: pageID, hits: 1 } },
        { upsert: true }
      ).then(() => {
        res.json({ pageID: pageID, hits: 1 });
      });
    }
  });
});

app.get("/", (req, res) => {
  res.redirect("/index.html");
});

app.use((req, res) => {
  res.status(404).send("Invalid URL.");
});

app.listen(3000, () => console.log("listening at http://localhost:3000"));