import express from "express"

const router = express.Router();

router.get("/blog", (req,res) => {
    res.json({mesage: "This is the blog route!"})
});

export default router;