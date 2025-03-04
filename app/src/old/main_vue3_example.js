const { reactive, toRefs, computed, onMounted } = Vue
const { axioss } = axios
const app = Vue.createApp({
    setup() {
        const state = reactive({
            pokemons: [],
            filteredPokemon: computed(() => updatePokemon()),
            text: "",
            urlIdLookup: {},
        });

        const fetchPokemon = () => {
            axios
                .get("https://pokeapi.co/api/v2/pokemon?offset=0")
                .then((response) => {
                    state.pokemons = response.data.results; // 👈 get just results
                });
        };

        fetchPokemon();

        // 👇 function to get index
        const getPokemonId = (item) => {
            return state.pokemons.findIndex((p) => p.name === item);
        };

        function updatePokemon() {
            if (!state.text) {
                return [];
            }
            return state.pokemons.filter((pokemon) =>
                pokemon.name.includes(state.text)
            );
        }
        // 👇 return new function
        return { ...toRefs(state), fetchPokemon, updatePokemon, getPokemonId };
    },
})
app.mount('#app')

/*const app = createApp(App)
app.use(VueAxios, axios)
app.mount('#app')*/

// window.axios = axios;

// window.axios.defaults.headers.common['X-Requested-With'] = 'XMLHttpRequest';



// const { createApp, ref } = Vue

/*
createApp({
    setup() {
        const message = ref('Hello vue!')
        return {
            message
        }
    }
}).mount('#app')*/
