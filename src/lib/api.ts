const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

export const api = {
    async login(email: string, password: string) {
        const response = await fetch(`${API_URL}/api/login`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
        },
        body: JSON.stringify({ email, password }),
        });

        if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Login failed');
        }

        return response.json();
    },

    async logout(token: string) {
        const response = await fetch(`${API_URL}/api/logout`, {
        method: 'GET',
        headers: {
            'Authorization': `Bearer ${token}`,
            'Accept': 'application/json',
        },
        });

        return response.json();
    },

    async getProjects(token?: string) {
        const headers: HeadersInit = {
        'Accept': 'application/json',
        };
        
        if (token) {
        headers['Authorization'] = `Bearer ${token}`;
        }

        const response = await fetch(`${API_URL}/api/projects`, { headers });
        return response.json();
    },

};