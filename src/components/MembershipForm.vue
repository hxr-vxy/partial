<script setup>
import { ref } from 'vue';


const name = ref("")
const studID = ref("")
const email = ref("")
const club = ref("")
const memType = ref("")
const confirmation = ref("")
const reason = ref("")


const emit = defineEmits(["membership-submitted"])


function submitForm() {
    emit("membership-submitted", {
        name: name.value, studID: studID.value, email: email.value, club: club.value, memType: memType.value, confirmation: confirmation.value, reason: reason.value
    }
    )
}

</script>

<template>
    <form @submit.prevent="submitForm">
        <input v-model="name" type="text" placeholder="Name"> <br>
        <input v-model="studID" type="number" placeholder="Student ID"> <br>
        <input v-model="email" type="email" placeholder="Email"> <br>
        <label>Select a vlub</label> <br>
    
        <select v-model="club"><br>
            <option>Programaming Club</option>
            <option>Multimedia Club</option>
            <option>Robotics Club</option>
            <option>Cybersecurity Club</option>
            <option>Web Development Club</option>
        </select><br>

        <label>Select member type</label><br>
        <input v-model="memType" type="radio" value="Regular Member">
        <label>Regular Member</label><br>
        <input v-model="memType" type="radio" value="Officer">
        <label>Officer</label> <br>
        <input v-model="memType" type="radio" value="Volunteer">
        <label>Volunteer</label> <br>

        <input v-model="confirmation" type="checkbox" value="Confimation"><br>
        <label>Confirm</label><br>

        <textarea placeholder="Reason for joining"></textarea><br>

        <button @click="submitForm">Submit</button>
        
    </form>
</template>