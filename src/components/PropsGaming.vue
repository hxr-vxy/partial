<script setup>

defineProps({

    ngan: String
})

</script>

<template>
    <h1>Name: {{ name }}</h1>
    <form>
        <input type="text" placeholder="ngan" :value="ngan">
    </form>
</template>