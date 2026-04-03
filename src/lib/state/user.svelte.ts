export function createUserState() {
	let user = $state(null);
	let isAuthenticated = $derived(user !== null);

	return {
		get user() { return user; },
		get isAuthenticated() { return isAuthenticated; },
		login(userData) { user = userData; },
		logout() { user = null; }
	};
}

export const authState = createUserState();