<!-- <script setup>
import App from '..App.vue'
</script>

<template>
    <App name="harvey" studId="18020" course="BSIT" year="third" email="harveyiiiquibol@gmail.com"></App>
</template> -->

<script setup>

import { defineProps } from 'vue';
import StudentForm from './StudentForm.vue';
import App from '../App.vue'

const props = defineProps({
    membershipData: {
        type: Object,
        required: true
    }
})


</script>

<template>

    <p>Name: {{ name }}</p>
    <p>Student ID: {{ studID }}</p>
    <p>Course: {{ course }}</p>
    <p>Year: {{ year }}</p>
    <p>Email: {{ email }}</p>


</template>