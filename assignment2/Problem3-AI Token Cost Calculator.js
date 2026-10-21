function calculateAiCost(tokensUsed) {
  if (typeof tokensUsed !== "number" || tokensUsed < 0) {
    return "Invalid";
  }
  return Math.max(0, Math.floor((tokensUsed - 500) / 100) * 5);
}

// console.log(calculateAiCost(300));
// console.log(calculateAiCost(500));
// console.log(calculateAiCost(650));
// console.log(calculateAiCost(1000));
// console.log(calculateAiCost(-10));
// console.log(calculateAiCost("500"));
