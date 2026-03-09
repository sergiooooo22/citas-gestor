<template>
  <div class="fondo-pantalla">
    <div class="contenedor-perfil">
      <div class="caja-perfil">
        <h2>Perfil de Usuario</h2>

        <div v-if="mensajeError" class="error">
          {{ mensajeError }}
        </div>

        <div v-else>
          <div class="informacion-perfil" v-if="!modoEdicion">
            <div class="elemento-perfil">
              <strong>Nombre:</strong>
              <span>{{ datosPerfil.nombre }}</span>
            </div>

            <div class="elemento-perfil">
              <strong>Apellido:</strong>
              <span>{{ datosPerfil.apellido }}</span>
            </div>

            <div class="elemento-perfil">
              <strong>Usuario:</strong>
              <span>{{ datosPerfil.usuario }}</span>
            </div>

            <div class="elemento-perfil">
              <strong>Correo:</strong>
              <span>{{ datosPerfil.correo }}</span>
            </div>

            <div class="elemento-perfil">
              <strong>Teléfono:</strong>
              <span>{{ datosPerfil.telefono }}</span>
            </div>
          </div>

          <div v-if="modoEdicion">
            <div class="elemento-perfil">
              <label>Nombre:</label>
              <input v-model="datosPerfil.nombre" type="text" />
            </div>

            <div class="elemento-perfil">
              <label>Apellido:</label>
              <input v-model="datosPerfil.apellido" type="text" />
            </div>

            <div class="elemento-perfil">
              <label>Correo:</label>
              <input v-model="datosPerfil.correo" type="email" />
            </div>

            <div class="elemento-perfil">
              <label>Teléfono:</label>
              <input v-model="datosPerfil.telefono" type="text" />
            </div>
          </div>

          <button v-if="!modoEdicion" @click="editarPerfil">
            Editar perfil
          </button>

          <button v-if="modoEdicion" @click="guardarPerfil">
            Guardar cambios
          </button>

          <button @click="volverInicio">
            Volver al inicio
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import apiService from '../../services/apiServices';

const router = useRouter();

const datosPerfil = ref({
  usuario: '',
  nombre: '',
  apellido: '',
  correo: '',
  telefono: '',
});

const mensajeError = ref('');
const modoEdicion = ref(false);

const obtenerPerfil = async () => {
  try {
    const datos = await apiService.obtenerPerfil();

    datosPerfil.value = {
      usuario: datos.username,
      nombre: datos.name,
      apellido: datos.lastname,
      correo: datos.email,
      telefono: datos.phone,
    };

  } catch (error) {
    mensajeError.value = error.message;
  }
};

const guardarPerfil = async () => {
  try {
    await apiService.guardarPerfil(datosPerfil.value);

    modoEdicion.value = false;

  } catch (error) {
    mensajeError.value = error.message;
  }
};

const editarPerfil = () => {
  modoEdicion.value = true;
};

const volverInicio = () => {
  router.push('/citas');
};

onMounted(obtenerPerfil);
</script>

<style scoped>
@import '/src/assets/perfil.scss';
</style>