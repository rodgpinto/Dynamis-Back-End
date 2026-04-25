const JsonModel = require('./JsonModel');

class Tienda extends JsonModel {
    constructor() {
        super('tiendas.json');
    }
}

module.exports = new Tienda();