import {Client, Account, ID} from "appwrite";
import conf from "../conf/config";

export class AuthService {
    client = new Client();
    account;

    constructor(){
        this.client
            .setEndpoint(conf.appwriteUrl)
            .setProject(conf.appwriteProjectId)
        this.account = new Account(this.client)
    }

    async createAccount({email, password, name}){
        try{
            const userAccount = await this.account.create(ID.unique(), email, password, name);
            if(userAccount){
                //call another method to redirect directly and login automatically
                return  this.login({email, password});
            } else {
                return userAccount;
            }
        } catch(error){
            throw error;
        }
    }
 
    async login({email, password}){
        try {
            return await this.account.createEmailPasswordSession(email, password)
        } catch (error) {
            throw error;
        }
    }

    async getCurrentUserStatus(){
        try {
            return await this.account.get();
        } catch (error){
            return null;
        }
        return null;
    }

    async logout(){
        try {
            await this.account.deleteSessions();
        } catch (error) {
            console.log("Appwrite service:: logout :: error", error)
        }
    }
}

const authService = new AuthService

export default authService