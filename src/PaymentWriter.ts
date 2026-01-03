import { CSVWriter } from "./index.js";

interface Payment {
  id: number;
  amount: number;
  to: string;
  notes: string;
}

// instantiate CSVWriter class
const paymentWriter = new CSVWriter<Payment>(["id", "amount", "to", "notes"]);

paymentWriter.addRows([
  { id: 1, amount: 50, to: "yoshi", notes: "for design work" },
  { id: 2, amount: 100, to: "mario", notes: "for dev work" },
  { id: 3, amount: 200, to: "luigi", notes: "for being nice" },
]);

paymentWriter.save("./data/payments.csv");
