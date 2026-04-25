const Comercio = require('../models/Comercio');
const Tienda = require('../models/Tienda'); 

const crearComercio = (req, res) => {
    const datosDelComercio = req.body;
    const nuevoComercio = Comercio.create(datosDelComercio);
    res.status(201).json({ mensaje: 'Comercio creado con éxito', data: nuevoComercio });
};

const obtenerComercios = (req, res) => {
    const comercios = Comercio.getAll();
    res.status(200).json(comercios);
};

const actualizarComercio = (req, res) => {
    const { id } = req.params;
    const datosNuevos = req.body;
    const comercioActualizado = Comercio.update(id, datosNuevos);
    if (!comercioActualizado) {
        return res.status(404).json({ error: 'Comercio no encontrado en Dynamis.' });
    }
    res.status(200).json({ mensaje: 'Comercio actualizado', data: comercioActualizado });
};

const eliminarComercio = (req, res) => {
    const { id } = req.params;
    const tiendasDelComercio = Tienda.getAll().filter(t => t.comercioId === id && t.estado === 'Activa');
    
    if (tiendasDelComercio.length > 0) {
        return res.status(400).json({ error: `No se puede eliminar. El comercio tiene ${tiendasDelComercio.length} tienda(s) activa(s).` });
    }

    const comercioDadoDeBaja = Comercio.update(id, { estado: 'Inactivo' });
    if (!comercioDadoDeBaja) {
        return res.status(404).json({ error: 'Comercio no encontrado.' });
    }

    res.status(200).json({ mensaje: 'Comercio dado de baja (Inactivo) correctamente.' });
};

// Exportamos las cuatro
module.exports = {
    crearComercio,
    obtenerComercios,
    actualizarComercio,
    eliminarComercio
};