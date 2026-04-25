const fs = require('fs');
const path = require('path');
const crypto = require('crypto'); 
class JsonModel {
    constructor(filename) {
        this.filePath = path.join(__dirname, '../../data', filename);
    }

    readData() {
        const data = fs.readFileSync(this.filePath, 'utf-8');
        return JSON.parse(data);
    }

    writeData(data) {
        fs.writeFileSync(this.filePath, JSON.stringify(data, null, 2));
    }


    getAll() {
        return this.readData();
    }

    getById(id) {
        const data = this.readData();
        return data.find(item => item.id === id);
    }

    create(item) {
        const data = this.readData();
        
        const newItem = { 
            id: crypto.randomUUID(), 
            ...item 
        };
        
        data.push(newItem); 
        this.writeData(data); 
        
        return newItem; 
    }
}

module.exports = JsonModel; 