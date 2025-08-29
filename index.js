const express = require("express");
const path = require("path");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Serve frontend
app.use(express.static(path.join(__dirname, "frontend")));
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "frontend/index.html"));
});

// BFHL API route
app.post("/bfhl", (req, res) => {
  const { n, data } = req.body;
  try {
    if (!n || !Array.isArray(data) || data.length !== n) {
      return res.status(400).json({
        is_success: false,
        error: "Invalid input: send { n: number, data: [elements...] }",
      });
    }

    let evens = [], odds = [], alphabets = [], specials = [], sum = 0, concatAlpha = "";

    data.forEach(item => {
      if (/^-?\d+$/.test(item)) {
        let num = parseInt(item);
        if (num % 2 === 0) evens.push(item);
        else odds.push(item);
        sum += num;
      } else if (/^[a-zA-Z]+$/.test(item)) {
        alphabets.push(item.toUpperCase());
        concatAlpha += item;
      } else {
        specials.push(item);
      }
    });

    function alternatingCapsReverse(str) {
      let res = "", toggle = true;
      for (let ch of str.split("").reverse()) {
        res += toggle ? ch.toUpperCase() : ch.toLowerCase();
        toggle = !toggle;
      }
      return res;
    }

    return res.status(200).json({
      is_success: true,
      user_id: "john_doe_17091999",
      email: "john@xyz.com",
      roll_number: "ABCD123",
      odd_numbers: odds,
      even_numbers: evens,
      alphabets: alphabets,
      special_characters: specials,
      sum: sum.toString(),
      concat_string: alternatingCapsReverse(concatAlpha),
    });
  } catch (err) {
    return res.status(500).json({ is_success: false, error: err.message });
  }
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
