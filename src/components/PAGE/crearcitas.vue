<template>
  <div class="fondo-pantalla">
    <div class="crear-cita-container">
      <h2>Crear Cita</h2>

      <div>
        <select v-model="centroSeleccionado">
          <option value="" disabled>Seleccione un centro de salud</option>
          <option
            v-for="centro in centrosDisponibles"
            :key="centro.name"
            :value="centro.name"
          >
            {{ centro.name }}
          </option>
        </select>

        <DatePicker
          v-model="fechaCita"
          :min-date="new Date()"
          :disabled-dates="citasOcupadas"
        />

        <button @click="crearCita">Crear Cita</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import DatePicker from '@vuepic/vue-datepicker';
import Swal from 'sweetalert2';
import '@vuepic/vue-datepicker/dist/main.css';

const router = useRouter();
const centroSeleccionado = ref('');
const fechaCita = ref(null);
const citasOcupadas = ref([]);

const centrosDisponibles = [
  { name: 'Centro de Salud Madrid Norte', address: 'Calle de la Salud, 123, Madrid' },
  { name: 'Centro Médico Madrid Sur', address: 'Avenida de la Medicina, 456, Madrid' }
];

const formatoFecha = (fecha) => {
  if (!fecha) return '';
  const d = new Date(fecha);
  const dia = d.getDate().toString().padStart(2, '0');
  const mes = (d.getMonth() + 1).toString().padStart(2, '0');
  const año = d.getFullYear();
  const horas = d.getHours().toString().padStart(2, '0');
  return `${dia}/${mes}/${año} ${horas}:00:00`;
};

const crearCita = async () => {
  try {
    const token = localStorage.getItem('token');
    if (!token) throw new Error('No estás autenticado. Inicia sesión.');

    if (!centroSeleccionado.value)
      throw new Error('Debes seleccionar un centro');

    if (!fechaCita.value)
      throw new Error('Debes seleccionar una fecha');

    const fechaFormateada = formatoFecha(fechaCita.value);

    // Obtener citas existentes
    const citas = JSON.parse(localStorage.getItem('citas')) || [];

    // Verificar si ya existe una cita en ese centro y fecha
    const citaExistente = citas.find(
      c => c.center === centroSeleccionado.value && c.date === fechaFormateada
    );

    if (citaExistente) {
      throw new Error('Ya existe una cita en esa fecha y centro');
    }

    // Crear nueva cita
    const nuevaCita = {
      center: centroSeleccionado.value,
      date: fechaFormateada
    };

    citas.push(nuevaCita);
    localStorage.setItem('citas', JSON.stringify(citas));

    Swal.fire({
      icon: 'success',
      title: 'Cita creada',
      text: 'Tu cita ha sido creada con éxito.',
    });

    setTimeout(() => router.push('/citas'), 1500);

  } catch (error) {
    Swal.fire({
      icon: 'error',
      title: 'Error',
      text: error.message || 'Hubo un error',
    });
  }
};
</script>

<style lang="scss" scoped>
@import "../../assets/crearcitas.scss";
</style>