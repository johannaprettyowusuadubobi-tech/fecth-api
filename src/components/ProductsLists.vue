
<template>
<div>
  <v-container>
   <v-row>
    <v-col    v-for=" (spoon, i) in cloths"
    :cols="4"
    :key="i">
    <v-card
    class="mx-auto my-4"
    max-width="400"

  >
  <v-carousel
  cycle
  height="400"
  hide-delimiter-background
  show-arrows-on-hover
  >
    <v-img
      class="white--text align-end"
    >
    <template v-slot:prev="{on, attrs}">
      <v-btn
      color="success"
      v-bind="attrs"
      v-on="on"
      >
        previous slide
      </v-btn>
    </template>
      <template v-slot:next="{ on, attrs }">
      <v-btn
        color="info"
        v-bind="attrs"
        v-on="on"
      >Next slide</v-btn>
      </template>
      <v-carousel-item
            height="200px"
      v-for="(fork, m) in spoon.images"
      :src="fork"
      :key="m"
      >
        </v-carousel-item>
     
    </v-img>


    <v-card-text class="text--primary">
      

      
    </v-card-text>
    </v-carousel>
     <v-card-title>{{ spoon.title }}  </v-card-title>
     <v-card-subtitle> Price: R{{ spoon.price }} | Quantity: {{ spoon.qty }}</v-card-subtitle>
     <v-card-subtitle>
        {{ spoon.description }}
    </v-card-subtitle>

    <v-card-actions>
      <v-btn
      icon
        color="purple accent-1"
        @click="addToCart(spoon)"
      >
              <v-icon size="24px">
               mdi-cart-outline
       </v-icon>
      </v-btn>  
    </v-card-actions> 

    </v-card>
  </v-col>
   </v-row> 

  </v-container>
  
  </div>
</template>

<script>
  export default {

    mounted() {
    // this is where i want every thing to run as the page is loading
    this.getLieliesCloths()
  },
    data: () => ({
cloths: []
    }),
    methods: {
      addToCart(spoon) {
     this.$emit('add-to-cart',spoon)
      },
      getLieliesCloths(){
        fetch("https://api.escuelajs.co/api/v1/products")
        .then(response => response.json())
        .then(response => {
          this.cloths = response.map(res=> ({...res,qty:1}))
        }) 
      }
    }
  }
</script>
