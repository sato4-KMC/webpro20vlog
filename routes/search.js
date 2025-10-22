//route/create.js
var express = require("express");
var router = express.Router();

const { PrismaClient } = require("../generated/prisma");
const prisma = new PrismaClient();

// 新規作成用のフォーム表示
router.get("/", function (req, res, next) {
  res.render("search");
});

// フォーム表示提出後の処理
router.post("/", async function (req, res, next) {
  try {
    const q = req.body.q
    const FillteredVlogs = await prisma.Vlogs.findMany({where: {title: {contains: q}}});
    res.render("search", { q: q, results: FillteredVlogs });
  } catch (error) {
    console.error(error);
    res.status(500).send("Error creating student");
  }
});

module.exports = router;