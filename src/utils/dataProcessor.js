const processData = (inputArray) => {
  const oddNumbers = [];
  const evenNumbers = [];
  const alphabets = [];
  const specialCharacters = [];
  let numbersSum = 0;
  const alphabetChars = [];

  inputArray.forEach((item) => {
    const itemStr = String(item);

    if (/^\d+$/.test(itemStr)) {
      const num = parseInt(itemStr);
      numbersSum += num;

      if (num % 2 === 0) {
        evenNumbers.push(itemStr);
      } else {
        oddNumbers.push(itemStr);
      }
    } else if (/^[a-zA-Z]+$/.test(itemStr)) {
      alphabets.push(itemStr.toUpperCase());

      for (const char of itemStr) {
        alphabetChars.push(char.toLowerCase());
      }
    } else {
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
      return index % 2 === 0 ? char.toUpperCase() : char.toLowerCase();
    })
    .join("");
};

module.exports = {
  processData,
};
