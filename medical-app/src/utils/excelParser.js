import * as XLSX from 'xlsx';

export const parseExcelFile = (file) => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const data = new Uint8Array(e.target.result);
                const workbook = XLSX.read(data, { type: 'array' });
                const sheetName = workbook.SheetNames[0];
                const worksheet = workbook.Sheets[sheetName];
                const json = XLSX.utils.sheet_to_json(worksheet);

                // Clean unnamed columns
                const cleanedData = json.map(row => {
                    const newRow = {};
                    Object.keys(row).forEach(key => {
                        if (!key.startsWith('Unnamed')) {
                            newRow[key] = row[key];
                        }
                    });
                    return newRow;
                });

                resolve(cleanedData);
            } catch (error) {
                reject(error);
            }
        };
        reader.onerror = (error) => reject(error);
        reader.readAsArrayBuffer(file);
    });
};
