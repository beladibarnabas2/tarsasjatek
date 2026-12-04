<script setup>
import { createGames, deleteGames, getGames } from '../api/games';
</script>
<script>
export default {
    name: 'GamesDashboard',
    data() {
        return {
            games: [],
            newGame: {
                title: "",
                category: "",
                image: "",
                isAvailable: false
            }
        }
    },
    methods: {
        async loadGames() {
            this.games = await getGames();
        },
        async submitCreateGames() {
            await createGames();
            this.loadGames();
        },
        async removeGame(id){
            await deleteGames(id);
            this.loadGames();
        }
    },
    mounted(){
        this.loadGames();
    }
}
</script>
<template>
<form @submit.prevent="submitCreateGames">
    <label for="title">Játék címe</label>
    <input type="text" name="title">
    
    <label for="category">Kategória</label>
    <input type="text" name="category">
    
    <label for="image">Borítókép URL címe</label>
    <input type="text" name="image">

    <button type="submit">Játék mentése</button>
</form>

<table>
    <thead>
        <tr>
            <th>ID</th>
            <th>Borító</th>
            <th>Cím</th>
            <th>Kategória</th>
            <th>Állapot</th>
            <th>Művelet</th>
        </tr>
    </thead>
    <tbody>
        <tr v-for="game in games" :key="game.id">
            <td>{{ game.id }}</td>
            <td><img :src=game.image :alt=game.title></td>
            <td>{{ game.title }}</td>
            <td>{{ game.category }}</td>
            <td>{{ game.isAvailable ? 'Elérhető' : 'Kölcsönözve' }}</td>
            <td><button @click="removeGame(game.id)">Törlés</button></td>
        </tr>
    </tbody>
</table>



</template>