const { processData } = require("../utils/dataProcessor");

const USER_DETAILS = {
  full_name: "Medhansh Jain",
  birth_date: "17082004",
  email: "medhansh.jain2022a@vitstudent.ac.in",
  roll_number: "22BCE0725",
};

const processBFHL = async (req, res) => {
  try {
    const { data } = req.body;

    if (!data || !Array.isArray(data)) {
      return res.status(400).json({
        is_success: false,
        message: "Invalid input: data should be an array",
      });
    }

    const processedData = processData(data);

    const response = {
      is_success: true,
      user_id: `${USER_DETAILS.full_name}_${USER_DETAILS.birth_date}`,
      email: USER_DETAILS.email,
      roll_number: USER_DETAILS.roll_number,
      odd_numbers: processedData.oddNumbers,
      even_numbers: processedData.evenNumbers,
      alphabets: processedData.alphabets,
      special_characters: processedData.specialCharacters,
      sum: processedData.sum,
      concat_string: processedData.concatString,
    };

    res.status(200).json(response);
  } catch (error) {
    console.error("Error processing BFHL request:", error);
    res.status(500).json({
      is_success: false,
      message: "Internal server error",
    });
  }
};

const getBFHL = (req, res) => {
  res.status(200).json({
    operation_code: 1,
  });
};

module.exports = {
  processBFHL,
  getBFHL,
};
