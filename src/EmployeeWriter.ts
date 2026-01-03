import { CSVWriter } from "./index.js";

interface Employee {
  id: number;
  name: string;
  role: string;
  salary: number;
}

const employeeWriter = new CSVWriter<Employee>(["id", "name", "role", "salary"]);

employeeWriter.addRows([
  { id: 1, name: "Naruto Uzumaki", role: "Hokage", salary: 100000 },
  { id: 2, name: "Sasuke Uchiha", role: "Wandering Shinobi", salary: 95000 },
  { id: 3, name: "Sakura Haruno", role: "Medical Ninja", salary: 90000 },
  { id: 4, name: "Kakashi Hatake", role: "Former Hokage", salary: 98000 },
]);

employeeWriter.save("./data/employees.csv");
