var express = require("express");
var router = express.Router();

const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

/* GET home page. */
router.post("/", async function (req, res, next) {
  try {
    const keyword = req.body.serchwold;
    const blog = await prisma.blog.findMany({
      where: {
        OR: [
          { title: { contains: keyword } },
          { text: { contains: keyword } },
        ],
      },
    });
    res.render("serch", { blog: blog, keyword: keyword, });
  } catch (error) {
    console.error(error);
    res.status(500).send("Error fetching data");
  }
});

module.exports = router;
