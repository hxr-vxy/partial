<script>

export default{

    data() {
        return {
            message: "Hello World!"
        };
    }, 

    methods: {
        changeMessage() {
            this.message = "Hello Lord";
        },
        resetMessage() {
            this.message = "Hello World!";
        }
    },

    computed: {
        message() {
            return `New Message: ${this.message}`;
        }
    }
}

</script>

<template>
    <div>
        <h1>Options Page</h1>
        <p>This is the options page</p>
        <p>{{ message }}</p>
        <button @click="changeMessage">Change Message</button>
        <button @click="resetMessage">Reset Message</button>
    </div>
</template>