const router = require("express").Router();
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { User, loginSchema } = require("../model/user");

// POST /api/auth  → login
router.post("/", async (req, res) => {
  try {
    // Validate input
    const { error, value } = loginSchema.validate(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    // Find user by email
    const user = await User.findOne({ email: value.email.toLowerCase() });
    if (!user) return res.status(401).send("Invalid email or password");

    // Check password
    const ok = await bcrypt.compare(value.password, user.passwordHash);
    if (!ok) return res.status(401).send("Invalid email or password");

    // Create JWT token
    const token = jwt.sign(
      {
        id: user._id,
        email: user.email,
        name: user.firstName,
      },
      process.env.JWT_SECRET || "dev_secret_change_me", 
      { expiresIn: process.env.JWT_EXPIRES_IN || "1h" }
    );

    // Send response
    res.send({
      message: "Logged in successfully",
      token,
      id: user._id,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
    });
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
});

module.exports = router;
