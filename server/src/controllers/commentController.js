const pool = require("../config/db");

const addComment = async (req, res) => {
  try {
    const { id } = req.params;
    const { message } = req.body;

    if (!message) {
      return res.status(400).json({
        message: "Comment message is required",
      });
    }

    let ticketCheck;

    if (req.user.role === "admin") {
      ticketCheck = await pool.query("SELECT * FROM tickets WHERE id = $1", [
        id,
      ]);
    } else {
      ticketCheck = await pool.query(
        "SELECT * FROM tickets WHERE id = $1 AND user_id = $2",
        [id, req.user.id]
      );
    }

    if (ticketCheck.rows.length === 0) {
      return res.status(404).json({
        message: "Ticket not found or access denied",
      });
    }

    const result = await pool.query(
      `INSERT INTO comments (message, ticket_id, user_id)
       VALUES ($1, $2, $3)
       RETURNING *`,
      [message, id, req.user.id]
    );

    await pool.query(
      `INSERT INTO activities (ticket_id, user_id, action, details)
       VALUES ($1, $2, $3, $4)`,
      [
        id,
        req.user.id,
        "Comment Added",
        "A new comment was added to the ticket.",
      ]
    );

    res.status(201).json({
      message: "Comment added successfully",
      comment: result.rows[0],
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error while adding comment",
      error: error.message,
    });
  }
};

module.exports = {
  addComment,
};