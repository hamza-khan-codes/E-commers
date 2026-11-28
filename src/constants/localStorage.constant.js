const keys = {
    usersKey: "Users", // must be Array of obj
    currentUserKey: "CurrentUser",
    rememberMe: "rememberMe"
}

const Schema = {
    user: ({firstName, lastName, email, profileImage, password, interests})=> ( {
        _id: crypto.randomUUID(),
        firstName,
        lastName,
        email,
        profileImage,
        password: password,
        interests,
        createdAt: Date.now(),
        updatedAt:Date.now()
        
    })
}

export {keys ,Schema}