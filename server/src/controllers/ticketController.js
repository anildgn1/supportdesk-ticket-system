const pool = require("../config/db");

const createTicket = async (req, res) => {
  try {
    const { title, description, priority, category } = req.body;

    if (!title || !description) {
      return res.status(400).json({
        message: "Title and description are required",
      });
    }

    const result = await pool.query(
      `INSERT INTO tickets (title, description, priority, category, user_id)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [
        title,
        description,
        priority || "Medium",
        category || "General",
        req.user.id,
      ]
    );

    await pool.query(
      `INSERT INTO activities (ticket_id, user_id, action, details)
       VALUES ($1, $2, $3, $4)`,
      [
        result.rows[0].id,
        req.user.id,
        "Ticket Created",
        `Ticket was created with ${result.rows[0].priority} priority.`,
      ]
    );

    res.status(201).json({
      message: "Ticket created successfully",
      ticket: result.rows[0],
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error while creating ticket",
      error: error.message,
    });
  }
};

const getTickets = async (req, res) => {
  try {
    let result;

    if (req.user.role === "admin") {
      result = await pool.query(
        `SELECT 
          tickets.*,
          users.name AS user_name,
          users.email AS user_email
         FROM tickets
         JOIN users ON tickets.user_id = users.id
         ORDER BY tickets.created_at DESC`
      );
    } else {
      result = await pool.query(
        `SELECT 
          tickets.*,
          users.name AS user_name,
          users.email AS user_email
         FROM tickets
         JOIN users ON tickets.user_id = users.id
         WHERE tickets.user_id = $1
         ORDER BY tickets.created_at DESC`,
        [req.user.id]
      );
    }

    res.json({
      count: result.rows.length,
      tickets: result.rows,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error while fetching tickets",
      error: error.message,
    });
  }
};

const getTicketById = async (req, res) => {
  try {
    const { id } = req.params;

    let result;

    if (req.user.role === "admin") {
      result = await pool.query(
        `SELECT 
          tickets.*,
          users.name AS user_name,
          users.email AS user_email
         FROM tickets
         JOIN users ON tickets.user_id = users.id
         WHERE tickets.id = $1`,
        [id]
      );
    } else {
      result = await pool.query(
        `SELECT 
          tickets.*,
          users.name AS user_name,
          users.email AS user_email
         FROM tickets
         JOIN users ON tickets.user_id = users.id
         WHERE tickets.id = $1 AND tickets.user_id = $2`,
        [id, req.user.id]
      );
    }

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: "Ticket not found",
      });
    }

    const comments = await pool.query(
      `SELECT 
        comments.*,
        users.name AS user_name,
        users.email AS user_email
       FROM comments
       JOIN users ON comments.user_id = users.id
       WHERE comments.ticket_id = $1
       ORDER BY comments.created_at ASC`,
      [id]
    );

    const activities = await pool.query(
      `SELECT
        activities.*,
        users.name AS user_name,
        users.email AS user_email
       FROM activities
       JOIN users ON activities.user_id = users.id
       WHERE activities.ticket_id = $1
       ORDER BY activities.created_at DESC`,
      [id]
    );

    res.json({
      ticket: result.rows[0],
      comments: comments.rows,
      activities: activities.rows,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error while fetching ticket",
      error: error.message,
    });
  }
};

const updateTicket = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, status, priority, category } = req.body;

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
        message: "Ticket not found",
      });
    }

    const currentTicket = ticketCheck.rows[0];

    const updatedTicket = await pool.query(
      `UPDATE tickets
       SET 
        title = $1,
        description = $2,
        status = $3,
        priority = $4,
        category = $5,
        updated_at = CURRENT_TIMESTAMP
       WHERE id = $6
       RETURNING *`,
      [
        title || currentTicket.title,
        description || currentTicket.description,
        status || currentTicket.status,
        priority || currentTicket.priority,
        category || currentTicket.category,
        id,
      ]
    );

    const activityDetails = [];

    if (title && title !== currentTicket.title) {
      activityDetails.push("Title was updated.");
    }

    if (description && description !== currentTicket.description) {
      activityDetails.push("Description was updated.");
    }

    if (status && status !== currentTicket.status) {
      activityDetails.push(
        `Status changed from ${currentTicket.status} to ${status}.`
      );
    }

    if (priority && priority !== currentTicket.priority) {
      activityDetails.push(
        `Priority changed from ${currentTicket.priority} to ${priority}.`
      );
    }

    if (category && category !== currentTicket.category) {
      activityDetails.push(
        `Category changed from ${currentTicket.category} to ${category}.`
      );
    }

    if (activityDetails.length > 0) {
      await pool.query(
        `INSERT INTO activities (ticket_id, user_id, action, details)
         VALUES ($1, $2, $3, $4)`,
        [id, req.user.id, "Ticket Updated", activityDetails.join(" ")]
      );
    }

    res.json({
      message: "Ticket updated successfully",
      ticket: updatedTicket.rows[0],
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error while updating ticket",
      error: error.message,
    });
  }
};

const deleteTicket = async (req, res) => {
  try {
    const { id } = req.params;

    let result;

    if (req.user.role === "admin") {
      result = await pool.query(
        "DELETE FROM tickets WHERE id = $1 RETURNING *",
        [id]
      );
    } else {
      result = await pool.query(
        "DELETE FROM tickets WHERE id = $1 AND user_id = $2 RETURNING *",
        [id, req.user.id]
      );
    }

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: "Ticket not found",
      });
    }

    res.json({
      message: "Ticket deleted successfully",
      ticket: result.rows[0],
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error while deleting ticket",
      error: error.message,
    });
  }
};

module.exports = {
  createTicket,
  getTickets,
  getTicketById,
  updateTicket,
  deleteTicket,
};