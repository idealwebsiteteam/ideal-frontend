
import NextAuth from "next-auth"
import GoogleProvider from "next-auth/providers/google";
import encryptObject from '@/utils/encryption'
import axios from "axios";

const baseURL = process.env.NEXT_PUBLIC_API_URL;

const handler = NextAuth({
    providers: [
        GoogleProvider({
            clientId: process.env.GOOGlE_CLIENT_ID,
            clientSecret: process.env.GOOGlE_CLIENT_SECRET,
            authorization: {
                params: {
                    prompt: 'select_account',
                },
            },
        })
    ],

    callbacks: {
        async jwt({ token, account }) {
            if (account) {
                token.loginType = account.provider;
                const encrpToken = encryptObject(token);
                const formData = new URLSearchParams()
                formData.append('social_token', encrpToken)
                try {
                    const response = await axios.post(`${baseURL}/user-social-login`, formData)
                    token.apiToken = response?.data?.token;
                    token.userData = response?.data;
                } catch (error) {
                    console.error('Error during API call:', error);
                }
            }
            return token;
        },

        async session({ session, token }) {
            session.loginType = token.loginType;
            session.apiToken = token.apiToken,
                session.userData = token.userData
            return session
        }

    },

})

export { handler as GET, handler as POST }