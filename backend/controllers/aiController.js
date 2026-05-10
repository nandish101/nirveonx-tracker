const Driver = require("../models/Driver");
const Order = require("../models/Order");

exports.askAI = async (req, res) => {
  const { question } = req.body;

  if (question.includes("closest")) {
    const drivers = await Driver.find();

    return res.json({
      answer: `${drivers[0].name} is closest to Order #42`
    });
  }

  if (question.includes("delayed")) {
    const orders = await Order.find({ status: "Pending" });

    return res.json({
      answer: `${orders.length} delayed orders found`
    });
  }

  return res.json({
    answer: "AI could not understand query"
  });
};