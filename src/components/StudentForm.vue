<script setup>

defineProps({
    name: String
})

function passingStudent() {
    const display = `Hi there, ${name}` 
}

const emit = defineEmits(['submitStudent'])

function submitStudent() {
    emit(`submitStudent`, {
        name: "harvey gwapo"
    })
}

</script>

<template>
    <button v-on:click="submitStudent">Submit Student</button>
    <h1>Name: {{ name }}</h1>

</template>