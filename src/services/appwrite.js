import { Client, Account, Databases } from 'appwrite';

const client = new Client();

client
    .setEndpoint('https://cloud.appwrite.io/v1') // Replace with your Appwrite Endpoint
    .setProject('iron-will-protocol'); // Replace with your Project ID

export const account = new Account(client);
export const databases = new Databases(client);

export default client;
