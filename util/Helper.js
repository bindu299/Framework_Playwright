const xlsx = require('xlsx');

class Helper {

  static readExcel(filePath, sheetName) {
    const workbook = xlsx.readFile(filePath);
    const sheet = workbook.Sheets[sheetName];
    if (!sheet) {
      throw new Error(`Sheet "${sheetName}" not found`);
    }
    return xlsx.utils.sheet_to_json(sheet);
  }

}

module.exports = Helper;  