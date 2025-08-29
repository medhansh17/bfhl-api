const processData = (inputArray) => {
  const oddNumbers = [];
  const evenNumbers = [];
  const alphabets = [];
  const specialCharacters = [];
  let numbersSum = 0;
  const alphabetChars = [];

  inputArray.forEach((item) => {
    const itemStr = String(item);

    // Check if it's a number
    if (/^\d+$/.test(itemStr)) {
      const num = parseInt(itemStr);
      numbersSum += num;

      if (num % 2 === 0) {
        evenNumbers.push(itemStr);
      } else {
        oddNumbers.push(itemStr);
      }
    }
    // Check if it's alphabetic (single or multiple characters)
    else if (/^[a-zA-Z]+$/.test(itemStr)) {
      alphabets.push(itemStr.toUpperCase());
      // Store individual characters for concatenation
      for (const char of itemStr) {
        alphabetChars.push(char.toLowerCase());
      }
    }
    // Everything else is special character
    else {
      // Handle mixed strings (like containing both letters and special chars)
      let hasAlpha = false;
      let hasSpecial = false;

      for (const char of itemStr) {
        if (/[a-zA-Z]/.test(char)) {
          hasAlpha = true;
          alphabetChars.push(char.toLowerCase());
        } else if (!/\d/.test(char)) {
          hasSpecial = true;
        }
      }

      if (hasAlpha && !hasSpecial && !/\d/.test(itemStr)) {
        alphabets.push(itemStr.toUpperCase());
      } else if (!hasAlpha || hasSpecial || /\d/.test(itemStr)) {
        specialCharacters.push(itemStr);
      }
    }
  });

  // Create concatenated string with alternating caps in reverse order
  const concatString = createAlternatingCapsString(alphabetChars.reverse());

  return {
    oddNumbers,
    evenNumbers,
    alphabets,
    specialCharacters,
    sum: numbersSum.toString(),
    concatString,
  };
};

const createAlternatingCapsString = (charArray) => {
  return charArray
    .map((char, index) => {
      return index % 2 === 0 ? char.toLowerCase() : char.toUpperCase();
    })
    .join("");
};

module.exports = {
  processData,
};
