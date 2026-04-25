const Tienda = require('../models/Tienda');
const Comercio = require('../models/Comercio');

const crearTienda = (req, res) => {
    const { nombre, dominio, comercioId } = req.body;
    const comercioExiste = Comercio.getById(comercioId);
    
    if (!comercioExiste || comercioExiste.estado === 'Inactivo') {
        return res.status(404).json({ error: 'El comercio referenciado no existe o está inactivo.' });
    }

    const nuevaTienda = Tienda.create({ nombre, dominio, comercioId, estado: 'Activa' });
    res.status(201).json({ mensaje: 'Tienda creada exitosamente', data: nuevaTienda });
};

const obtenerTiendas = (req, res) => {
    const tiendas = Tienda.getAll();
    const tiendasConDatos = tiendas.map(tienda => {
        const comercio = Comercio.getById(tienda.comercioId);
        return {
            ...tienda,
            nombreDelComercio: comercio ? comercio.nombre : 'Comercio no encontrado'
        };
    });
    res.status(200).json(tiendasConDatos);
};

const actualizarTienda = (req, res) => {
    const { id } = req.params;
    const datosNuevos = req.body;

    const tiendaActualizada = Tienda.update(id, datosNuevos);
    if (!tiendaActualizada) {
        return res.status(404).json({ error: 'Tienda no encontrada en Dynamis.' });
    }

    res.status(200).json({ mensaje: 'Tienda actualizada', data: tiendaActualizada });
};

const eliminarTienda = (req, res) => {
    const { id } = req.params;

    const tiendaDadaDeBaja = Tienda.update(id, { estado: 'Inactiva' });
    if (!tiendaDadaDeBaja) {
        return res.status(404).json({ error: 'Tienda no encontrada.' });
    }

    res.status(200).json({ mensaje: 'Tienda dada de baja (Inactiva) correctamente.' });
};

module.exports = {
    crearTienda,
    obtenerTiendas,
    actualizarTienda,
    eliminarTienda
};