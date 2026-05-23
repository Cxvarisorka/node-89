import { useAuth } from "../hooks/useAuth";

const Register = () => {
    const { register } = useAuth();

    const handleSubmit = (e) => {
        e.preventDefault();

        const data = {
            fullname: e.target.fullname.value,
            email: e.target.email.value,
            password: e.target.password.value
        };

        register(data);
    };

    return (
        <main>
            <h1>Register</h1>

            <form onSubmit={handleSubmit}>
                <input type="text" name="fullname" placeholder="Fullname" required />
                <input type="email" name="email" placeholder="Email" required />
                <input type="password" name="password" placeholder="Password" required />
                <button>Submit</button>
            </form>
        </main>
    )
};

export default Register;