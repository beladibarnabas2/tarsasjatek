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
            await createGames(this.newGame);
            this.loadGames();
        },
        async removeGame(id) {
            await deleteGames(id);
            this.loadGames();
        }
    },
    mounted() {
        this.loadGames();
    }
}
</script>
<template>
<section class="flex max-w-4xl mx-auto mt-8  flex-wrap ">
    <header class="flex flex-col gap-2">
        <article>
            <aside class="">
                <div class="bg-amber-600 text-white p-2 rounded-xl w-10 shadow shadow-amber-600">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-box preview-icon"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>
            
                </div>
                </aside>
            <aside>
                <h2 class="text-2xl font-bold w-2/3">Társasjáték Klub</h2>
                <p class="text-slate-500 text-xs">Kölcsönözhető és játszható társasjátékok nyilvántartása</p>
            </aside>
        </article>
        <article>
            
        </article>
    </header>

    <form @submit.prevent="submitCreateGames">
            
    <div class=" flex flex-col border-1 border-slate-200 rounded-m p-8 rounded-lg">
    <h4 class="font-semibold">Új társasjáték felvétele</h4>
    <p class="text-slate-500 text-xs">Add meg az új játék adatait a klub gyűjteményéhez.</p>
        <section class="flex flex-row">

        
        <div>
            <label for="title">Játék címe</label>
        <input v-model="newGame.title" type="text" name="title" placeholder="pl. Dixit" required class="border-1 border-slate-200 rounded-lg p-1">
        </div>
        
        <div>
            <label for="category">Kategória</label>
        <input v-model="newGame.category" type="text" name="category" placeholder="pl. családi" required class="border-1 border-slate-200 rounded-lg p-1">
        </div>
        
        <div>
            <label for="image">Borítókép URL címe</label>
        <input v-model="newGame.image" type="text" name="image" placeholder="http://placehold.com" required class="border-1 border-slate-200 rounded-lg p-1">
        </div>
        </section>

        <hr text-slate-200>

        <div flex justify-between>
            <input v-model="newGame.isAvailable" type="checkbox" name="isAvailable" required class="border-1 border-slate-200 rounded-lg">
        <label for="isAvailable">Jelenleg elérhető/kölcsönözhető</label>

            <button type="submit">Játék mentése</button>
        </div>
        
        </div>
    </form>


    <table class="">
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
                <td><img :src=game.image :alt=game.title class="h-24"></td>
                <td>{{ game.title }}</td>
                <td>{{ game.category }}</td>
                <td>{{ game.isAvailable ? 'Elérhető' : 'Kölcsönözve' }}</td>
                <td><button @click="removeGame(game.id)">Törlés</button></td>
            </tr>
        </tbody>
    </table>
</section>
</template>