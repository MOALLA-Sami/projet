const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");
const app = express();
const categorieRouter =require("./routes/categorie.route")
const scategorieRouter =require("./routes/scategorie.route")
const articleRouter =require("./routes/article.route")
//config dotenv
dotenv.config();
//Les cors
app.use(cors());
//BodyParser Middleware
app.use(express.json());
// Connexion à la base données
mongoose.connect(process.env.cnx)
  .then(() => {
    console.log("Connected to MongoDB");
  })
  .catch((err) => {
    console.log("MongoDB cinnection error", err);
    process.exit();
  });
// requête
app.get("/", (req, res) => {
  res.send("bonjour");
});
const PORT=process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is listening on port ${process.env.PORT}`);
});
module.exports = app;
app.use('/api/categories', categorieRouter)
app.use('/api/scategories', scategorieRouter);
app.use('/api/articles', articleRouter);
