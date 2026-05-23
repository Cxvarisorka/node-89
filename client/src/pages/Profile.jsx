import { useAuth } from "../hooks/useAuth";

const Profile = () => {
    const { user } = useAuth();

    return (
        <main>
            <h1>Profile</h1>
            <p>Fullname: {user.fullname}</p>
            <p>Email: {user.email}</p>
        </main>
    )
};

export default Profile;