
interface Grade {
  grade: number;
  name: string;
  color: string;
  units: string[];
}

export const GRADE_DATA: Grade[] = [
  {
    grade: 9,
    name: "Grade 9",
    color: "bg-orange-400",
    units: [
      "Unit 1", "Unit 1 + Unit 2", "Unit 2 + Unit 3", "Unit 1 + Unit 2 + Unit 3",
      "Unit 3 + Unit 4", "Unit 4 + Unit 5", "Unit 5 + Unit 6", "Unit 4 + Unit 5 + Unit 6",
      "Unit 6 + Unit 7", "Unit 7 + Unit 8", "Unit 8 + Unit 9", "Unit 7 + Unit 8 + Unit 9",
      "Unit 9 + Unit 10", "Unit 10 + Unit 11", "Unit 11 + Unit 12", "Unit 10 + Unit 11 + Unit 12"
    ]
  },
  {
    grade: 8,
    name: "Grade 8",
    color: "bg-blue-400",
    units: [
      "Unit 1", "Unit 1 + Unit 2", "Unit 2 + Unit 3", "Unit 1 + Unit 2 + Unit 3",
      "Unit 3 + Unit 4", "Unit 4 + Unit 5", "Unit 5 + Unit 6", "Unit 4 + Unit 5 + Unit 6",
      "Unit 6 + Unit 7", "Unit 7 + Unit 8", "Unit 8 + Unit 9", "Unit 7 + Unit 8 + Unit 9",
      "Unit 9 + Unit 10", "Unit 10 + Unit 11", "Unit 11 + Unit 12", "Unit 10 + Unit 11 + Unit 12"
    ]
  },
  {
    grade: 7,
    name: "Grade 7",
    color: "bg-teal-400",
    units: [
      "Unit 1", "Unit 1 + Unit 2", "Unit 2 + Unit 3", "Unit 1 + Unit 2 + Unit 3",
      "Unit 3 + Unit 4", "Unit 4 + Unit 5", "Unit 5 + Unit 6", "Unit 4 + Unit 5 + Unit 6",
      "Unit 6 + Unit 7", "Unit 7 + Unit 8", "Unit 8 + Unit 9", "Unit 7 + Unit 8 + Unit 9",
      "Unit 9 + Unit 10", "Unit 10 + Unit 11", "Unit 11 + Unit 12", "Unit 10 + Unit 11 + Unit 12"
    ]
  },
  {
    grade: 6,
    name: "Grade 6",
    color: "bg-yellow-400",
    units: [
      "Unit 1", "Unit 1 + Unit 2", "Unit 2 + Unit 3", "Unit 1 + Unit 2 + Unit 3",
      "Unit 3 + Unit 4", "Unit 4 + Unit 5", "Unit 5 + Unit 6", "Unit 4 + Unit 5 + Unit 6",
      "Unit 6 + Unit 7", "Unit 7 + Unit 8", "Unit 8 + Unit 9", "Unit 7 + Unit 8 + Unit 9",
      "Unit 9 + Unit 10", "Unit 10 + Unit 11", "Unit 11 + Unit 12", "Unit 10 + Unit 11 + Unit 12"
    ]
  }
];
