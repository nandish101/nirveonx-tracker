const Driver = require("../models/Driver");

exports.getDrivers = async (req, res) => {
  const drivers = await Driver.find();
  res.json(drivers);
};

exports.addDriver = async (req, res) => {
  const driver = await Driver.create(req.body);
  res.json(driver);
};