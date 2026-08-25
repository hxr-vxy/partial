<script setup>

import { defineProps } from 'vue';
import MembershipForm from './MembershipForm.vue';

const props = defineProps({
    membershipData: {
        type: Object,
        required: true
    }
})

// function recieve(student) {
//     console.log(student.name)
//     console.log(student.studID)
//     console.log(student.email)
//     console.log(student.club)
//     console.log(student.memType)
//     console.log(student.confirmation)
//     console.log(student.reason)
// }

</script>

<template>

    <p>name: {{ membershipData.name }}</p>
    <p>student ID: {{ membershipData.studID }}</p>
    <p>email: {{ membershipData.email }}</p>
    <p>club: {{ membershipData.club }}</p>
    <p>member type: {{ membershipData.memType }}</p>
    <p>reason: {{ membershipData.reason }}</p>

    <MembershipForm @submitForm="recieve"/>

</template>