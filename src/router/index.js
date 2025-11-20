import Vue from "vue"
import VueRouter from 'vue-router'

import HomeView from '@/views/HomeView.vue'
import AboutView from '@/views/AboutView.vue'
import ShoppingCart from "@/components/ShoppingCart.vue"

import ProductsLists from "@/components/ProductsLists.vue"



const routes = [
  { path: '/home', component: ProductsLists },
  { path: '/homePage', component: HomeView},
  { path: '/about', component: AboutView },
  { path: '/shoppingCart', component: ShoppingCart},
]

Vue.use(VueRouter)
export const router = new VueRouter({
  mode:"history",
  routes,
})

export default router
