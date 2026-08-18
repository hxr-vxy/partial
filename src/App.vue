<!-- <!-- <script setup>
import Sample from './components/NewSample.vue'
</script>

<template>
  <Sample />
</template> -->

<script setup>
// import BookCard from './components/BookCard.vue';

import Oten from './components/Oten.vue'
import WelcomeForm from './components/WelcomeForm.vue';
import RegistrationForm from './components/RegistrationForm.vue';
import StudentForm from './components/StudentForm.vue';
import PropsGaming from './components/PropsGaming.vue';
import Emit from './components/Emit.vue';

function handleSubmit(name, age, address, course, year) {
  console.log("Name", name)
  
}

import MembershipForm from './components/MembershipForm.vue';

function handleMembershipSubmit(membershipData) {
  console.log("Membership Data:", membershipData);
}



import MembershipDisplay from './components/MembershipDisplay.vue';

</script>



<template>
  <!-- <Oten /> -->
  <!-- <WelcomeForm /><hr>
  <RegistrationForm /><hr> -->
  <!-- <StudentForm name="Harvey" /> -->
  <!-- <PropsGaming name="Harvey" ngan="Opaw"/>
  <Emit @change="handleSubmit"/> -->

  <MembershipForm @membership-submitted="handleMembershipSubmit" />
  <MembershipDisplay :membershipData="membershipDatas" />
</template>

