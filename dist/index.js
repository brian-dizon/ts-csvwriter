import { appendFileSync } from "fs";
export class CSVWriter {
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
    formatRow(value) {
        return this.columns.map((col) => value[col]).join(",");
    }
}
//# sourceMappingURL=index.js.map