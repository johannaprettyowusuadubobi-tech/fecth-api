<template>
  <v-app>
    <v-app-bar app color="purple">
<h1 style="color: #8C9EFF">
  CYDER FALCON
</h1>
      <v-spacer></v-spacer>

  
     <v-btn
        icon
       src="@/views/HomeView.vue"
        @click="showHome()"
        
      >
      <v-icon size="24px"
      color="#8C9EFF"
      >
               mdi-home
       </v-icon>
      </v-btn>

       <v-btn
        icon
        @click="showProduct()"
        src="@/components/ProductsList.vue"
      >
      <v-icon size="24px"
      color="#8C9EFF"
      >
               mdi-database
       </v-icon>
      </v-btn>
      <v-btn
        src="@/views/AboutView.vue"
        @click="showAbout()"
        text
      >
      <v-icon size="24px"
      color="#8C9EFF"
      >
               mdi-information
       </v-icon>
      </v-btn>
      <v-badge
        :content="cart.length"
        :value="cart.length"
        color="green accent-3"
        overlap
      >
      <v-icon size="24px" 
      @click="showShoppingCart()"
      color="#8C9EFF "
      >
            mdi-cart-outline    
       </v-icon>
      </v-badge>
    </v-app-bar>

    <v-main>
    <HomeView v-if="home" @next-page="showProduct"></HomeView>
    <ProductsLists v-else-if="products" @add-to-cart="addToCart"></ProductsLists>
    <AboutView v-else-if="about"></AboutView>
    <shoppingCart v-else-if="cart" :products="cart"></shoppingCart>
  
    </v-main>
  </v-app>
</template>

<script>
import HomeView from '@/views/HomeView.vue'
import AboutView from '@/views/AboutView.vue'
import ShoppingCart from "@/components/ShoppingCart.vue"

import ProductsLists from "@/components/ProductsLists.vue"

export default {
  name: 'App',
  components:{
    HomeView, 
    ProductsLists, 
    AboutView,
    ShoppingCart,
    
  },

  data: () => ({
    home:true,
    products:false,
    about:false,
    shoppingCart:false,
    cart:[],
    icons: [],
  
  }),
      methods: {
        addToCart(spoon){
          this.cart.push(spoon)
        },
        showProduct(){
        this.products = true
        this.home = false
        this.about = false
        this.shoppingCart = false
        this.contactUs = false
        },
      showShoppingCart(){
    this.products = false
    this.home = false
    this.about = false,
    this.shoppingCart = false,
    this.contactUs = true
      },
        showAbout(){
        this.products = false
       this.home = false
      this.about = true
    this.shoppingCart = false,
    this.contactUs = false
      },      

      showHome(){
       this.home = true
       this.products = false

      },
    }
};
</script>
