/**
 * Validation middleware — "The Gatekeeper Rule: Never Trust the Client."
 * Runs BEFORE the request reaches the controller so bad data never
 * touches business logic. Returns 400 Bad Request on failure.
 */

function validateTaskInput(req, res, next) {
  const { title, priority } = req.body;
  const errors = [];

  // Syntactic validation: is the shape correct?
  if (!title || typeof title !== "string") {
    errors.push("title is required and must be a string.");
  } else if (title.trim().length < 3) {
    errors.push("title must be at least 3 characters long.");
  } else if (title.trim().length > 100) {
    errors.push("title must not exceed 100 characters.");
  }

  // Semantic validation: is the value logically valid?
  const allowedPriorities = ["low", "normal", "high"];
  if (priority !== undefined && !allowedPriorities.includes(priority)) {
    errors.push(`priority must be one of: ${allowedPriorities.join(", ")}.`);
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      error: "Validation failed",
      details: errors,
    });
  }

  // Sanitize before passing along
  req.body.title = title.trim();
  next();
}

function validateIdParam(req, res, next) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({
      success: false,
      error: "Validation failed",
      details: ["id parameter must be a positive integer."],
    });
  }
  req.params.id = id;
  next();
}

module.exports = { validateTaskInput, validateIdParam };
