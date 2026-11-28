import { Api } from "@mui/icons-material";
import { keys, Schema } from "../constants/localStorage.constant";

const ApiError = (code, msg) => {
    const error = new Error(msg);
    error.statusCode = code;
    throw error;
};

const requiredError = ({
    firstName,
    lastName,
    email,
    password,
}) => {
    const error = !firstName || !lastName
        ? "First Name and Last Name is required."
        : !email || !password
            ? "Email and password is required."
            : null;

    return error;
};

const getDBData = (key) => {
    if (!key) ApiError(500, "Something went wrong key is required.")
    const data = localStorage.getItem(key);
    if (!data) return null; // Handles missing keys

    try {
        return JSON.parse(data); // Returns the array/object if it's valid JSON
    } catch (err) {
        return data; // return str
    }
};

const setDBData = (key,data) => {
    if (!key || !data) ApiError(500, "Something went wrong key and data is required.")
    const Data = getDBData(key)
    if (typeof (Data) === "string" && typeof (data) === "string") {
       return localStorage.setItem(key,data)
    }
    const DATA = JSON.stringify(data)
    localStorage.setItem(key,DATA)
};





const getCurrentUser = () => { // Extract Current user
    const userId = getDBData(keys.currentUserKey)
    const user = getDBData(keys.usersKey)
    if (!user) {
        localStorage.removeItem(keys.currentUserKey)
        ApiError(404, "User is not exist")
    }
    return user.find((s) => s._id === userId)
}

const getUserByEmail = (email) => {
    if(!email) ApiError(400,"Email is required.")
    const user = getDBData(keys.usersKey).find((s) => s.email.trim() === email.trim())
    if (!user) {
        ApiError(404, "User is not exist.")
    }
    return user
} 

const getUsers = () => { // get all Users
    return getDBData(keys.usersKey)
}

const checkUserExist = () => { // ether false or true
    const data = getDBData(keys.currentUserKey)
    if (!data) return false
    return true 
}

const registerUser =  (userData) => {
    const error = requiredError(userData);

    if (error) {
        ApiError(400, error);
    }

    const {
        firstName,
        lastName,
        email,
        password,
        profileImage,
        interests
    } = userData;

    const Users = JSON.parse(localStorage.getItem(keys.usersKey)) || []
    const userExist = Users.some((s) => s.email == email)
    
    if (userExist) {
        ApiError(400,"User email is already exist.")
    }

    const user = Schema.user(userData)
    console.log("Schema :",user,"passwor", password)

    setDBData(keys.currentUserKey, user._id)
    const users = getUsers()
    let newData
    if (users) newData = [...users, user]
    else newData = [user]
    
    setDBData(keys.usersKey,newData)
    return user
};

const loginUser = ({ email, passcode, remember }) => {

    if (!email || !passcode) ApiError(400, "Email and password is required.")
    
    const user = getUserByEmail(email)

    if (user.password !== passcode) ApiError(404, "Password is invaild.")
    
    if(remember) setDBData(keys.currentUserKey,user._id)
    return user
}





export {registerUser,checkUserExist,getUsers,getCurrentUser,setDBData,getDBData,loginUser}