<template>
  <div class="register-container">
    <div class="register-box">
      <h2>Registro</h2>

      <div class="input-group">
        <input v-model="name" placeholder="Nombre" />
        <input v-model="lastname" placeholder="Apellido" />
        <input v-model="email" type="email" placeholder="Correo" />
        <input v-model="phone" placeholder="Teléfono" />
        <input v-model="date" type="date" placeholder="Fecha de nacimiento" />
        <input v-model="username" placeholder="Usuario" />
        <input v-model="password" type="password" placeholder="Contraseña" />
      </div>

      <button @click="register">Registrarse</button>

      <p v-if="errorMsg" class="error">{{ errorMsg }}</p>
      <p v-if="successMsg" class="success">{{ successMsg }}</p>

      <p class="login-link">
        ¿Ya estás registrado?
        <a href="#" @click="goToLogin">Inicia sesión</a>
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import Swal from 'sweetalert2';
import 'sweetalert2/dist/sweetalert2.min.css';
import apiService from '../../services/apiServices';

const router = useRouter();

const username = ref('');
const password = ref('');
const name = ref('');
const lastname = ref('');
const email = ref('');
const phone = ref('');
const date = ref('');
const errorMsg = ref('');
const successMsg = ref('');

const register = async () => {
  try {
    await apiService.register({
      name: name.value,
      lastname: lastname.value,
      email: email.value,
      phone: phone.value,
      username: username.value,
      password: password.value,
      date: date.value,
    });

    successMsg.value = 'Usuario registrado correctamente';
    errorMsg.value = '';

    Swal.fire({
      icon: 'success',
      title: 'Cuenta creada con éxito',
      showConfirmButton: false,
      timer: 1500
    });

    setTimeout(() => router.push('/login'), 1500);

  } catch (error) {
    errorMsg.value = error.message || 'Error en el registro';
    successMsg.value = '';

    Swal.fire({
      icon: 'error',
      title: 'Error',
      text: error.message || 'Error en el registro'
    });
  }
};

const goToLogin = () => {
  router.push('/login');
};
</script>

<style scoped>
@import "../../Registro.scss";
</style>