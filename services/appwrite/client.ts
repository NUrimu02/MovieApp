import {
  Account,
  Client,
  Databases,
  type Models,
} from "react-native-appwrite";

export const DATABASE_ID = process.env.EXPO_PUBLIC_APPWRITE_DATABASE_ID!;
export const COLLECTION_ID = process.env.EXPO_PUBLIC_APPWRITE_COLLECTION_ID!;
export const REVIEWS_COLLECTION_ID =
  process.env.EXPO_PUBLIC_APPWRITE_REVIEWS_COLLECTION_ID!;

const client = new Client()
  .setEndpoint("https://cloud.appwrite.io/v1")
  .setProject(process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID!)
  .setPlatform("com.mymovieapp");

export const database = new Databases(client);
export const account = new Account(client);

export const getCurrentUser = async (): Promise<Models.User | null> => {
  try {
    return await account.get();
  } catch {
    return null;
  }
};
