import { GetContactByIdResponse, GetTaskByIdResponse } from '@iamweird/planfix-api-client';

// 1. Define your API base URL and Token
const API_URL = 'https://your-account.planfix.com/rest';
const TOKEN = 'your-bearer-token';

async function getContact(id: string) {
    // 2. Make the fetch request
    const response = await fetch(`${API_URL}/contact/${id}`, {
        headers: {
            'Authorization': `Bearer ${TOKEN}`,
            'Content-Type': 'application/json',
        },
    });

    const data = await response.json();

    // 3. Validate the response using the generated Zod schema
    // This throws an error if the response doesn't match the schema
    const validatedContact = GetContactByIdResponse.parse(data);

    return validatedContact; // Fully typed as the Zod inferred type
}

async function run() {
    try {
        const contact = await getContact('123');
        console.log('Contact Name:', contact.contact?.name);
    } catch (error) {
        console.error('Validation failed or API error:', error);
    }
}

run();
