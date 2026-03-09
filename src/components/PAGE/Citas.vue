<template>
  <div class="fondo-pantalla">
    <div class="citas-container">
      <div class="header">
        <h2>Citas</h2>

        <button @click="verPerfil" class="profile-button">
          Ver mi Perfil
        </button>

        <button @click="mostrarModal = true" class="logout-button">
          Cerrar Sesión
        </button>
      </div>

      <button
        @click="router.push('/crearcitas')"
        class="create-button"
      >
        Crear Cita
      </button>

      <p v-if="mensajeError" class="error">{{ mensajeError }}</p>
      <p v-if="mensajeTodoBien" class="success">{{ mensajeTodoBien }}</p>

      <div v-if="misCitas.length > 0">
        <h3>Mis Citas</h3>
        <ul>
          <li v-for="cita in misCitas" :key="cita.id">
            <p><strong>Centro Médico:</strong> {{ cita.center }}</p>
            <p><strong>Fecha:</strong> {{ cita.date }}</p>
            <button
              @click="cancelarCita(cita)"
              class="cancel-button"
            >
              Cancelar Cita
            </button>
          </li>
        </ul>
      </div>

      <p v-if="misCitas.length === 0">
        No tienes citas.
      </p>

      <div v-if="todasCitas.length > 0">
        <h3>Todas las Citas</h3>
        <ul>
          <li v-for="cita in todasCitas" :key="cita.id">
            <p><strong>Centro Médico:</strong> {{ cita.center }}</p>
            <p><strong>Fecha:</strong> {{ cita.date }}</p>
          </li>
        </ul>
      </div>

      <p v-if="todasCitas.length === 0">
        No hay ninguna cita creada por otro usuario.
      </p>

      <div v-if="mostrarModal" class="modal-overlay">
        <div class="modal">
          <p>¿Estás seguro de que quieres cerrar sesión?</p>
          <button @click="cerrarSesion" class="confirm-button">
            Sí
          </button>
          <button
            @click="mostrarModal = false"
            class="cancel-button"
          >
            No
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
const misCitas = ref([]);
const todasCitas = ref([]);
const mensajeError = ref('');
const mensajeTodoBien = ref('');
const mostrarModal = ref(false);

const cargarCitas = async () => {
  try {
    mensajeError.value = '';
    misCitas.value = await apiService.obtenerCitasUsuario();
    todasCitas.value = await apiService.obtenerTodasCitas();
  } catch (error) {
    mensajeError.value = error.message;
  }
};

const cancelarCita = async (cita) => {
  try {
    mensajeError.value = '';
    mensajeTodoBien.value = '';

    await apiService.cancelarCita(cita);

    mensajeTodoBien.value = 'Cita cancelada con éxito';

    await cargarCitas(); // refresca lista

  } catch (error) {
    mensajeError.value = error.message;
  }
};

const cerrarSesion = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('currentUser');
  router.push('/');
};

const verPerfil = () => {
  router.push('/verperfil');
};

onMounted(cargarCitas);
</script>

<style lang="scss" scoped>
@import '../../assets/citas.scss';
</style>