<script setup>
import { RouterLink } from 'vue-router';

</script>

<template>
  <div>
    <nav>
      <RouterLink to="/">Home</RouterLink>
      |
      <RouterLink to="/product">Product</RouterLink>
      |
      <RouterLink to="/order">Order</RouterLink>
      |
      <RouterLink to="/basket">Basket</RouterLink>
      |
      <RouterLink to="/options">Options</RouterLink>
      <!-- |
      <RouterLink to="/composable">Composable</RouterLink> -->
    </nav>


    <br>
    <RouterView />
  </div>
</template>