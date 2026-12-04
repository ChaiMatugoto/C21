//route/create.js
var express = require("express");
var router = express.Router();

const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

// フォーム表示提出後の処理
router.post("/", async function (req, res, next) {
  try {
    await prisma.blog.create({
      data: {
        title: req.body.title,
        day: req.body.day,
        text: req.body.text,
      },
    });
    res.status(201).redirect("/");
  } catch (error) {
    console.error(error);
    res.status(500).send("Error creating student");
  }
});

module.exports = router;
