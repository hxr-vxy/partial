<script setup>
import { ref } from 'vue';


const name = ref("")
const age = ref("")
const address = ref("")
const course = ref("")
const year = ref("")

const emit = defineEmits(["change"])

function submitForm() {
    emit("change", {
        name: name.value, age: age.value, address: address.value, course: course.value, year: year.value
    }
    )
}

</script>

<template>
    <form @submit.prevent="submitForm">
        <input v-model="name" @input="submitForm" type="text" placeholder="Name">
        <input v-model="age" @input="submitForm" type="text" placeholder="Age">
        <input v-model="address" @input="submitForm" type="text" placeholder="Address">
        <input v-model="course" @input="submitForm" type="text" placeholder="Course">
        <input v-model="year" @input="submitForm" type="text" placeholder="Year">
        <button type="submit">Submit</button>
    </form>

    <h1>Change Format</h1>
    <p>Name {{ name }}</p>
    <p>Age {{ age }}</p>
    <p>Address {{ address }}</p>
    <p>Course {{ course }}</p>
    <p>Year {{ year }}</p>


</template>