import express from "express";

const app = express();

// Middleware
app.use(express.json());

// Health check route
app.get("/", (req, res) => {
  res.json({
    message: "API is running 🚀",
    status: "success",
    timestamp: new Date(),
  });
});

// Example API route
app.get("/api/users", (req, res) => {
  res.json([
    { id: 1, name: "John" },
    { id: 2, name: "Alice" },
  ]);
});

// POST route example
app.post("/api/users", (req, res) => {
  const user = req.body;

  if (!user.name) {
    return res.status(400).json({ error: "Name is required" });
  }

  res.status(201).json({
    message: "User created",
    user,
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    error: "Route not found",
  });
});

// Global error handler
app.use((err, req, res, next) => {
  res.status(500).json({
    error: "Something went wrong",
    details: err.message,
  });
});

const PORT = process.env.PORT || 8080;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server is running on port ${PORT}`);
});
