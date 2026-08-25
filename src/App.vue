<script setup>

import { defineProps } from 'vue';

const props = defineProps({
    membershipData: {
        type: Object,
        required: true
    }
})


import StudentForm from './components/StudentForm.vue';


function handleMembershipSubmit(membershipData) {
  console.log("Membership Data:", membershipData);
}


</script>



<template>

  <StudentForm @student-submitted="handleMembershipSubmit"/>
</template>

