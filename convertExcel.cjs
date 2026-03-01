const XLSX = require('xlsx');
const fs = require('fs');
const path = require('path');

try {
    const excelPath = 'c:\\Users\\javi_\\Desktop\\Obras sociales\\Paula Barrea.xlsx';
    const outputPath = 'c:\\Users\\javi_\\Desktop\\Obras sociales\\medical-app\\src\\data\\obrasSociales.json';

    console.log(`Reading Excel file from: ${excelPath}`);
    const workbook = XLSX.readFile(excelPath);
    const sheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[sheetName];

    // Convert to JSON
    const data = XLSX.utils.sheet_to_json(worksheet, { defval: "" });

    // Write to output path
    fs.writeFileSync(outputPath, JSON.stringify(data, null, 2));
    console.log(`Successfully wrote JSON to: ${outputPath} with ${data.length} records.`);
} catch (error) {
    console.error("Error converting Excel to JSON:", error);
}
