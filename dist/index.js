"use strict";
// CSV Writer Project
Object.defineProperty(exports, "__esModule", { value: true });
class CSVWriter {
    columns;
    constructor(columns) {
        this.columns = columns;
        this.csv = this.columns.join(",") + "\n";
    }
    // properties
    csv;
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
//# sourceMappingURL=index.js.map