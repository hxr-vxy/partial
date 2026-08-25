<script setup>
import { ref } from 'vue';
import StudentDisplay from './StudentDisplay.vue';


const name = ref("")
const studID = ref("")
const course = ref("")
const year = ref("")
const email = ref("")


const emit = defineEmits(["student-submitted"])


function submitForm() {
    emit("student-submitted", {
        name: name.value, studID: studID.value, course: course.value, year: year.value, email: email.value
    }
    )
}

</script>

<template>
    <div>
        <form @submit.prevent="submitForm">
        <input v-model="name" type="text" placeholder="Name"> <br>
        <input v-model="studID" type="number" placeholder="Student ID"> <br>
        <label>Select a course</label> <br>
    
        <select v-model="course"><br>
            <option value="BSIT">BSIT</option>
            <option value="BSCS">BSCS</option>
            <option value="BSIS">BSIS</option>
        </select><br>

        <label>Select year level</label><br>
        <input v-model="year" type="radio" value="first">
        <label>First Year</label><br>
        <input v-model="year" type="radio" value="second">
        <label>Second Year</label><br>
        <input v-model="year" type="radio" value="third">
        <label>Third Year</label><br>
        <input v-model="year" type="radio" value="fourth">
        <label>Fourth Year</label><br>

        <input type="email" v-model="email" placeholder="Enter your email">

        <button @click="submitForm">Submit</button>
        
    </form>
    <p>Student Info</p>
    <StudentDisplay name="Harvey" studID="18020" course="BSIT" year="third" email="harveyiiiquibol@gmail.com"/>
    </div>


</template>