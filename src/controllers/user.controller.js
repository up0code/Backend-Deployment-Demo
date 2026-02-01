const getUsers = (req, res) => {
  res.status(200).json({
    success: true,
    data: [
      { id: 1, name: "Alice" },
      { id: 2, name: "Bob" }
    ]
  });
};

module.exports = { getUsers };