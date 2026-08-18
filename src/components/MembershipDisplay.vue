<script setup>

import { defineProps } from 'vue';

const props = defineProps({
    membershipData: {
        type: Object,
        required: true
    }
})

</script>

<template>

    <p>name: {{ membershipData.name }}</p>
    <p>student ID: {{ membershipData.studID }}</p>
    <p>email: {{ membershipData.email }}</p>
    <p>club: {{ membershipData.club }}</p>
    <p>member type: {{ membershipData.memType }}</p>
    <p>reason: {{ membershipData.reason }}</p>

</template>