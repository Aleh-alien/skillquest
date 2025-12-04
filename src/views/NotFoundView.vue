<script setup>
</script>

<template>
  <v-container class="fill-height">
    <v-row align="center" justify="center">
      <v-col cols="12" sm="8" md="6" class="text-center">
        <v-icon size="120" color="grey-lighten-1" class="mb-4">mdi-map-marker-question</v-icon>
        <h1 class="text-h2 font-weight-bold mb-4">404</h1>
        <h2 class="text-h5 text-medium-emphasis mb-6">Страница не найдена</h2>
        <p class="text-body-1 text-medium-emphasis mb-8">
          Похоже, вы заблудились. Эта страница не существует или была перемещена.
        </p>
        <div class="d-flex justify-center ga-3">
          <v-btn to="/" color="primary" size="large" prepend-icon="mdi-home">
            На главную
          </v-btn>
          <v-btn to="/challenges" variant="outlined" size="large" prepend-icon="mdi-trophy">
            К челленджам
          </v-btn>
        </div>
      </v-col>
    </v-row>
  </v-container>
</template>
