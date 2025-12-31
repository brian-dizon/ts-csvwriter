// CSV Writer Project
// - npm install -D @types/node
import { appendFileSync } from "fs";
class CSVWriter {
    columns;
    constructor(columns) {
        this.columns = columns;
        this.csv = this.columns.join(",") + "\n";
    }
    // properties
    csv;
    // writing/saving a file
    save(filename) {
        appendFileSync(filename, this.csv);
        this.csv = "\n";
        console.log(`file saved to ${filename}`);
    }
    // methods
    addRows(values) {
        let rows = values.map((v) => this.formatRow(v));
        this.csv += rows.join("\n");
        console.log(this.csv);
    }
    formatRow(p) {
        return this.columns.map((col) => p[col]).join(",");
    }
}
// instantiate CSVWriter class
const writer = new CSVWriter(["id", "amount", "to", "notes"]);
writer.addRows([
    { id: 1, amount: 50, to: "yoshi", notes: "for design work" },
    { id: 2, amount: 100, to: "mario", notes: "for dev work" },
]);
writer.save("./data/payments.csv");
//# sourceMappingURL=index.js.map