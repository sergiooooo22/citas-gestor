// src/services/apiService.js

const apiService = {

  // =============================
  // CITAS
  // =============================

  async obtenerCitasUsuario() {
    const token = localStorage.getItem('token');
    const currentUser = localStorage.getItem('currentUser');

    if (!token || !currentUser) {
      throw new Error('No estás autenticado');
    }

    const citas = JSON.parse(localStorage.getItem('citas')) || [];

    return citas.filter(c => c.username === currentUser);
  },

  async obtenerTodasCitas() {
    const token = localStorage.getItem('token');
    if (!token) throw new Error('No estás autenticado');

    return JSON.parse(localStorage.getItem('citas')) || [];
  },

  async cancelarCita(cita) {
    const token = localStorage.getItem('token');
    const currentUser = localStorage.getItem('currentUser');

    if (!token || !currentUser) {
      throw new Error('No estás autenticado');
    }

    let citas = JSON.parse(localStorage.getItem('citas')) || [];

    // 👇 ahora borramos por ID (mucho más seguro)
    citas = citas.filter(
      (c) => !(c.id === cita.id && c.username === currentUser)
    );

    localStorage.setItem('citas', JSON.stringify(citas));

    return { msg: 'Cita cancelada correctamente' };
  },

  async crearCita(center, date) {
    const token = localStorage.getItem('token');
    const currentUser = localStorage.getItem('currentUser');

    if (!token || !currentUser) {
      throw new Error('No estás autenticado');
    }

    let citas = JSON.parse(localStorage.getItem('citas')) || [];

    const existe = citas.find(
      (c) =>
        c.center === center &&
        c.date === date &&
        c.username === currentUser
    );

    if (existe) {
      throw new Error('Ya existe una cita en esa fecha y centro');
    }

    const nuevaCita = {
      id: Date.now(), // 👈 ID único
      center,
      date,
      username: currentUser
    };

    citas.push(nuevaCita);

    localStorage.setItem('citas', JSON.stringify(citas));

    return { msg: 'Cita creada correctamente' };
  },

  // =============================
  // LOGIN
  // =============================

  async iniciarSesion(usuario, contrasena) {
    const users = JSON.parse(localStorage.getItem('users')) || [];

    const usuarioEncontrado = users.find(
      (u) => u.username === usuario && u.password === contrasena
    );

    if (!usuarioEncontrado) {
      throw new Error('Usuario o contraseña incorrectos');
    }

    const fakeToken = 'token-falso-123456';

    localStorage.setItem('token', fakeToken);
    localStorage.setItem('currentUser', usuario);

    return fakeToken;
  },

  async cerrarSesion() {
    localStorage.removeItem('token');
    localStorage.removeItem('currentUser');
  },

  // =============================
  // PERFIL
  // =============================

  async obtenerPerfil() {
    const token = localStorage.getItem('token');
    const currentUser = localStorage.getItem('currentUser');

    if (!token || !currentUser) {
      throw new Error('No estás autenticado');
    }

    const users = JSON.parse(localStorage.getItem('users')) || [];

    const usuario = users.find(u => u.username === currentUser);

    if (!usuario) {
      throw new Error('Usuario no encontrado');
    }

    return usuario;
  },

  async guardarPerfil(datosPerfil) {
    const token = localStorage.getItem('token');
    const currentUser = localStorage.getItem('currentUser');

    if (!token || !currentUser) {
      throw new Error('No estás autenticado');
    }

    let users = JSON.parse(localStorage.getItem('users')) || [];

    const index = users.findIndex(u => u.username === currentUser);

    if (index === -1) {
      throw new Error('Usuario no encontrado');
    }

    users[index] = {
      ...users[index],
      name: datosPerfil.nombre,
      lastname: datosPerfil.apellido,
      email: datosPerfil.correo,
      phone: datosPerfil.telefono,
    };

    localStorage.setItem('users', JSON.stringify(users));

    return { msg: 'Perfil actualizado correctamente' };
  },

  // =============================
  // REGISTRO
  // =============================

  async register(userData) {
    const users = JSON.parse(localStorage.getItem('users')) || [];

    const existe = users.find(
      (u) => u.username === userData.username || u.email === userData.email
    );

    if (existe) {
      throw new Error('El usuario ya existe');
    }

    const nuevoUsuario = {
      name: userData.name,
      lastname: userData.lastname,
      email: userData.email,
      phone: userData.phone,
      username: userData.username,
      password: userData.password,
      date: userData.date,
    };

    users.push(nuevoUsuario);
    localStorage.setItem('users', JSON.stringify(users));

    return { msg: 'Usuario registrado correctamente' };
  },
};

export default apiService;