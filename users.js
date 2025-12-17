const users = {};
const forbiddenUsers = {
    'dog': true,
    'bird': true,
    'fish': true,
};

const registeredUsers = {}

function isValid(username) {
    let isValid = true;
    isValid = !!username && username.trim();
    isValid = isValid && username.match(/^[A-Za-z0-9_]+$/);
    return isValid;
}

function isPermitted(username) {
    if (forbiddenUsers[username]) {
        return false;
    }

    return true;
}

function getUserData(username) {
    return users[username];
}

function addUserData(username, userData) {
    users[username] = userData;
    registeredUsers[username] = true;
}

function isRegistered(username) {
    return !!registeredUsers[username];
}

export default {
    isValid,
    isPermitted,
    getUserData,
    addUserData,
    isRegistered,
};
