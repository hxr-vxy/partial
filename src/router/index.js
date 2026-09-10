import { createRouter, createWebHistory } from "vue-router";

import Home from '../views/Home.vue'
import Product from '../views/Product.vue'
import Order from '../views/Order.vue'
import Basket from '../views/Basket.vue'
import Options from '../views/Option-Api.vue'
// import Composable from '../views/Composable-Api.vue'

const routes = [
    {
        path: "/",
        name: Home,
        component: Home
    },
    {
        path: "/product",
        name: Product,
        component: Product
    },
    {
        path: "/order",
        name: Order,
        component: Order
    },
    {
        path: "/basket",
        name: Basket,
        component: Basket
    },
    {
        path: "/options",
        name: Options,
        component: Options
    },
    // {
    //     path: "/composable",
    //     name: Composable,
    //     component: Composable
    // }
]


const router = createRouter({
    history: createWebHistory(),
    routes 
})

export default router