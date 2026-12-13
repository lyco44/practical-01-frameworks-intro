<script setup>
import { ref } from 'vue';

const count = ref(0);
</script>

<template>
  <main class="demo">
    <h1>Привіт, світ! Це Vue.js</h1>
    <p>Виконав: <strong>Штикер Міхаіл Андрійович, група КН 3\1</strong></p>
    <button type="button" @click="count++">Кліків: {{ count }}</button>
  </main>
</template>
