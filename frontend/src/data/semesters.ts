export interface Course {
  code: string;
  name: string;
  credits: number;
  hours: string;
}

export const semesters: Record<number, Course[]> = {
  6: [
    {
      code: "CS4402",
      name: "Seminario de Estudios Costarricenses",
      credits: 2,
      hours: "3 h",
    },
    {
      code: "IC4003",
      name: "Electiva I",
      credits: 3,
      hours: "4 h",
    },
    {
      code: "IC6400",
      name: "Investigación de Operaciones",
      credits: 4,
      hours: "4 h",
    },
    {
      code: "IC6600",
      name: "Principios de Sistemas Operativos",
      credits: 4,
      hours: "4 h",
    },
    {
      code: "IC7900",
      name: "Computación y Sociedad",
      credits: 2,
      hours: "1 h",
    },
    {
      code: "IC8071",
      name: "Seguridad del Software",
      credits: 3,
      hours: "9 h",
    },
  ],
};
