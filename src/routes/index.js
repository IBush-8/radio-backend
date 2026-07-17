const express = require("express");
const authRoutes = require("./auth.routes");
const uploadRoutes = require("./upload.routes");
const postRoutes = require("./post.routes");
const userRoutes = require("./user.routes")
const notificationRoutes = require("./notification.routes")
const savedPostRoutes = require("./savedPost.routes");

const router = express.Router();

router.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Radio API v1",
  });
});
router.use("/uploads", uploadRoutes);
router.use("/auth", authRoutes);
router.use("/posts", postRoutes);
router.use("/users",userRoutes);
router.use("/search", require("./search.routes"));
router.use("/notifications",notificationRoutes)
router.use("/saved-posts", savedPostRoutes);

module.exports = router;
