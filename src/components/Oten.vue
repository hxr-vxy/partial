<script setup>
import { ref } from 'vue';

const name = ref("");
const email = ref("");

function submit() {
    alert("Potanginamoka")
}
</script>

<template>
    <form @submit.prevent="submit">
        <input v-model="name"
        type="text" placeholder="Enter your name">

        <input v-model="email" type="email" placeholder="Email">

        <button type="submit">Submit</button>
    </form>
</template>