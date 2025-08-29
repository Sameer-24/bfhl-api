const express = require("express");
const bodyParser = require("body-parser");

const app = express();
app.use(bodyParser.json());

// POST route
app.post("/bfhl", (req, res) => {
  try {
    const inputArray = req.body.data;

    if (!Array.isArray(inputArray)) {
      return res.status(400).json({ is_success: false, error: "Invalid input format" });
    }

    const even_numbers = [];
    const odd_numbers = [];
    const alphabets = [];
    const special_characters = [];
    let sum = 0;

    inputArray.forEach(item => {
      if (typeof item === "number") {
        if (item % 2 === 0) {
          even_numbers.push(item);
        } else {
          odd_numbers.push(item);
        }
        sum += item;
      } else if (typeof item === "string") {
        if (/^[a-zA-Z]$/.test(item)) {
          alphabets.push(item.toUpperCase());
        } else {
          special_characters.push(item);
        }
      }
    });

    const reversedAlphabets = alphabets.slice().reverse().join("");

    return res.json({
      is_success: true,
      user_id: "your_user_id_123",       
      email: "your_email@example.com",    
      roll_number: "ABCD1234",            
      even_numbers,
      odd_numbers,
      alphabets,
      special_characters,
      sum,
      reversed_alphabets: reversedAlphabets
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ is_success: false, error: "Server error" });
  }
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
