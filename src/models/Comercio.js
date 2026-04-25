const JsonModel = require('./JsonModel');

class Comercio extends JsonModel {
    constructor() {
        super('comercios.json');
    }
}

module.exports = new Comercio();