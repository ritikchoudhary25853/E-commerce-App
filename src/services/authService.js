const AUTH_KEY = 'commercehub-users';

function getUsers() {
  const savedUsers = window.localStorage.getItem(AUTH_KEY);
  return savedUsers ? JSON.parse(savedUsers) : [];
}

function setUsers(users) {
  window.localStorage.setItem(AUTH_KEY, JSON.stringify(users));
}

export const authService = {
  register({ name, email, password }) {
    const users = getUsers();
    const normalizedEmail = email.trim().toLowerCase();

    if (users.some((user) => user.email === normalizedEmail)) {
      throw new Error('An account with this email already exists.');
    }

    const user = {
      id: crypto.randomUUID(),
      name: name.trim(),
      email: normalizedEmail,
      password,
      createdAt: new Date().toISOString(),
    };

    setUsers([...users, user]);

    return {
      id: user.id,
      name: user.name,
      email: user.email,
      createdAt: user.createdAt,
    };
  },

  login({ email, password }) {
    const normalizedEmail = email.trim().toLowerCase();
    const user = getUsers().find(
      (savedUser) => savedUser.email === normalizedEmail && savedUser.password === password,
    );

    if (!user) {
      throw new Error('Invalid email or password.');
    }

    return {
      id: user.id,
      name: user.name,
      email: user.email,
      createdAt: user.createdAt,
    };
  },
};
