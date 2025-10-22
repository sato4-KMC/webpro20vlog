//route/create.js
var express = require("express");
var router = express.Router();

const { PrismaClient } = require("../generated/prisma");
const prisma = new PrismaClient();

router.get('/', function(req, res, next) {
  res.send('respond with a resource');
});

// フォーム表示提出後の処理
router.post("/", async function (req, res, next) {
  try {
    const title = req.body.title;
    const description = req.body.description;
    
    await prisma.Vlogs.create({data: {
      title: title,
      postAt: new Date(),
      description: description
    }});
    
    res.status(200).redirect("/");
  } catch (error) {
    console.error(error);
    res.status(500).send("Error creating ");
  }
});

module.exports = router;