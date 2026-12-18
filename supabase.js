
const chitchatClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

console.log("ChitChat Supabase client initialized!");
async function signUpUser(email, password) {
    const { data, error } = await chitchatClient.auth.signUp({
        email: email,
        password: password
    });

    if (error) {
        alert(error.message);
        return;
    }

    alert("Verification code sent to your email!");
}