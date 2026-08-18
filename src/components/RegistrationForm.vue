<script setup>
import { ref } from 'vue';


    const fname = ref("")
    const lname = ref("")
    const mI = ref("")
    const address = ref("")
    const email = ref("")
    const birthDate = ref("")
    const shortDescription = ref("")
    const coures = ref("")

    function submit() {
        alert("Succesfully Registered!")
    }

</script>

<template>
    <form @submit.prevent="submit">
        <input v-model="fname" type="text" placeholder="Firstname" required><br>
        <input v-model="lname" type="text" placeholder="lastname" required><br>
        <input v-model="mI" type="text" placeholder="Middle Initial" required><br>
        <input v-model="address" type="text" placeholder="address" required><br>
        <input v-model="email" type="email" placeholder="Email" required><br>
        <input v-model="birthDate" type="date" placeholder="birth date"><br>
        <textarea v-model="shortDescription" placeholder="Short Description"></textarea>
        <select required>
            <option value="default">----Select Here----</option>
            <option value="coures">BSIT</option>
            <option value="coures">BSCS</option>
            <option value="coures">BSIS</option>
        </select>
        <button type="submit">Register</button>
    </form>
</template>