const competitors = [
  {
    name: "Asma",
    books: ["Human Anatomy", "Physiology"],
    totalPages: [300, 400],
    pagesRead: [250, 300]
  },
  {
    name: "Robina",
    books: ["Pharmacology", "Microbiology"],
    totalPages: [350, 250],
    pagesRead: [300, 200]
  },
  {
    name: "Farzana",
    books: ["Pathology", "Biochemistry"],
    totalPages: [400, 300],
    pagesRead: [350, 250]
  },
  {
    name: "Ahmad",
    books: ["Genetics", "Histology"],
    totalPages: [250, 200],
    pagesRead: [200, 150]
  }
];
function calculateProgress(pagesRead, totalPages) {
  return (pagesRead / totalPages) * 100;
}
function calculateTotalPagesRead(pagesReadArray) {

  let total = 0;

  for (let page of pagesReadArray) {
    total += page;
  }

  return total;
}
function calculateCompletionRate(
  pagesReadArray,
  totalPagesArray
) {

  let totalPercent = 0;

  for (let i = 0; i < pagesReadArray.length; i++) {

    totalPercent += calculateProgress(
      pagesReadArray[i],
      totalPagesArray[i]
    );
  }

  return totalPercent / pagesReadArray.length;
}
function awardPoints(
  totalPages,
  completionRate
) {
  return totalPages + completionRate * 2;
}
let highestScore = 0;
let champion = "";
for (let competitor of competitors) {

  let totalPages =
    calculateTotalPagesRead(
      competitor.pagesRead
    );

  let completionRate =
    calculateCompletionRate(
      competitor.pagesRead,
      competitor.totalPages
    );

  let score =
    awardPoints(
      totalPages,
      completionRate
    );

  let title;

  if (totalPages >= 400) {
    title = "Reading Star";
  } else if (totalPages >= 250) {
    title = "Dedicated Reader";
  } else {
    title = "Rising Reader";
  }

  console.log(
    competitor.name +
    " | Pages Read: " +
    totalPages +
    " | Completion Rate: " +
    completionRate.toFixed(2) +
    "%" +
    " | Score: " +
    score.toFixed(2) +
    " | " +
    title
  );

  if (score > highestScore) {
    highestScore = score;
    champion = competitor.name;
  }
}
console.log(
  "🏆 Champion of the Reading Championship: " +
  champion +
  " with " +
  highestScore.toFixed(2) +
  " points!"
);