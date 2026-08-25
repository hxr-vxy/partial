<script setup>

const props = defineProps({
  name: String,
  studID: Number,
  course: String,
  year: Number,
  Email: String
})


import StudentForm from './components/StudentForm.vue';


function handleMembershipSubmit(membershipData) {
  console.log("Membership Data:", membershipData);
}


</script>



<template>

  <StudentForm @student-submitted="handleMembershipSubmit"/>
</template>

