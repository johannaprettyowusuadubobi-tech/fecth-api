<template>
<div class="my-7" >
  <v-expansion-panels focusable>
    <v-expansion-panel
      v-for="(spoon,i) in products"
      :key="i"
    >
      <v-card-title>
      {{ spoon.title }}
      </v-card-title>
      <v-card-subtitle>
        {{ spoon.price }}
      </v-card-subtitle>
      <div class="mx-4 py-4">
        <span style="display: flex;justify-content: left;align-items: center;">
          <v-btn @click="increaseQuantity(i)">+</v-btn>
      </span>

       <span style="display: flex;justify-content: center;align-items: center;">
          <input label="Quantity" :value="spoon.qty" size="5" style="border: none;border-bottom: 1px solid black;"></input>
      </span>

        <span style="display: flex;justify-content: right;align-items: center;">
         <v-btn @click="reduceQuantity(i)" class="mt-n10">-</v-btn>
         </span>
      </div>

          <v-row>
      <v-col cols="4">
        <v-subheader> Quantity </v-subheader>
      </v-col>
      <v-col cols="8">
        <v-text-field
          label="Amount"
          :value="null"
          prefix="R"
        ></v-text-field>
      </v-col>
    </v-row>
      
    </v-expansion-panel>
  </v-expansion-panels>
</div>
</template>

<script>
export default {
  props:['products'],
mounted () {

},
data: () => ({
  qty: 1,
  pty: -1
}),
methods: {

increaseQuantity(position){
  this.products[position].qty += 1
},
reduceQuantity(i){
 this.product[i].pty -= 1
 console.log(pty)
}
}
}

</script>