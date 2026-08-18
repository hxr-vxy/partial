<script setup>

    defineProps({
        title: String, 
        author: String,
        available: Boolean
    })

</script>

<template>
    <p :class="{avail: available}">{{ title }}</p>
    <br>
    <p>{{ author }}</p>

</template>

<style>
.avail{
    color: green;
    font-weight: bold;
}
</style>