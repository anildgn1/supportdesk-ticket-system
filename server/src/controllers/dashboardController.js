const pool = require("../config/db");

const getDashboardStats = async (req, res) => {
  try {
    let queryCondition = "";
    let values = [];

    if (req.user.role !== "admin") {
      queryCondition = "WHERE user_id = $1";
      values = [req.user.id];
    }

    const totalTickets = await pool.query(
      `SELECT COUNT(*) FROM tickets ${queryCondition}`,
      values
    );

    const openTickets = await pool.query(
      `SELECT COUNT(*) FROM tickets ${queryCondition} ${
        queryCondition ? "AND" : "WHERE"
      } status = 'Open'`,
      values
    );

    const inProgressTickets = await pool.query(
      `SELECT COUNT(*) FROM tickets ${queryCondition} ${
        queryCondition ? "AND" : "WHERE"
      } status = 'In Progress'`,
      values
    );

    const resolvedTickets = await pool.query(
      `SELECT COUNT(*) FROM tickets ${queryCondition} ${
        queryCondition ? "AND" : "WHERE"
      } status = 'Resolved'`,
      values
    );

    const highPriorityTickets = await pool.query(
      `SELECT COUNT(*) FROM tickets ${queryCondition} ${
        queryCondition ? "AND" : "WHERE"
      } priority = 'High'`,
      values
    );

    res.json({
      totalTickets: Number(totalTickets.rows[0].count),
      openTickets: Number(openTickets.rows[0].count),
      inProgressTickets: Number(inProgressTickets.rows[0].count),
      resolvedTickets: Number(resolvedTickets.rows[0].count),
      highPriorityTickets: Number(highPriorityTickets.rows[0].count),
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error while fetching dashboard stats",
      error: error.message,
    });
  }
};

module.exports = {
  getDashboardStats,
};