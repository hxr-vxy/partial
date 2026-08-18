<script setup>
import { ref } from 'vue';


const name = ref('')
const age = ref('')
const course = ref('')
const year = ref('')
const address = ref("")

</script>

<template>
    <form @submit.prevent="welcome">
        <input v-model="name" type="text" placeholder="Enter your name">
        <input v-model="age" type="number" placeholder="Enter your age">
        <input v-model="address " type="text" placeholder="Enter your address" >
        <input v-model="course" type="text" placeholder="Enter your course">
        <input v-model="year" type="tetx" placeholder="Enter your year">
    </form>

    <p>Name: {{ name }}</p>
    <p>Age: {{ age }}</p>
    <p>Address: {{ address }}</p>
    <p>Course: {{ course }}</p>
    <p>Year: {{ year }}</p>

</template>