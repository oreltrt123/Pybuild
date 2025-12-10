"use client";
import React, { useContext, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import Lookup from "@/data/Lookup";
import { Button } from "../ui/button";
import { useGoogleLogin } from "@react-oauth/google";
import axios from "axios";
import { UserDetailContext } from "@/context/UserDetailContext";
import { useAction } from "convex/react";
import { api } from "@/convex/_generated/api";

function SignInDialog({ openDialog, closeDialog, mode }) {
  const { setUserDetail } = useContext(UserDetailContext);

  // Convex actions for email/password signup & login
  const signUpUserAction = useAction(api.users.SignUpUser);
  const loginUserAction = useAction(api.users.LoginUser);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  // Google login
  const googleLogin = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      try {
        const userInfo = await axios.get(
          "https://www.googleapis.com/oauth2/v3/userinfo",
          { headers: { Authorization: "Bearer " + tokenResponse?.access_token } }
        );

        const user = userInfo.data;

        setUserDetail(user);
        if (typeof window !== "undefined") {
          localStorage.setItem("user", JSON.stringify(user));
        }
        closeDialog(false);
      } catch (err) {
        console.log(err);
      }
    },
    onError: (err) => console.log(err),
  });

  // GitHub Login
  const githubLogin = async () => {
    const clientId = process.env.NEXT_PUBLIC_GITHUB_CLIENT_ID;
    const redirectUri = window.location.origin + "/github-callback"; // You need to create this page
    window.location.href = `https://github.com/login/oauth/authorize?client_id=${clientId}&scope=user:email&redirect_uri=${redirectUri}`;
  };

  const handleEmailPasswordSubmit = async () => {
    try {
      let user;
      if (mode === "signUp") {
        user = await signUpUserAction({ email, password, name });
      } else {
        user = await loginUserAction({ email, password });
      }

      setUserDetail(user);
      if (typeof window !== "undefined") {
        localStorage.setItem("user", JSON.stringify(user));
      }
      closeDialog(false);
    } catch (err) {
      console.log(err);
      setError(err.message);
    }
  };

  return (
    <Dialog open={openDialog} onOpenChange={closeDialog}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-white">
            {mode === "signIn" ? Lookup.SIGNIN_HEADING : "Create Account"}
          </DialogTitle>
          <DialogDescription className="text-white/80">
            {mode === "signIn" ? Lookup.SIGNIN_SUBHEADING : "Sign up with your email"}
          </DialogDescription>
        </DialogHeader>

        <div className="flex flex-col gap-2 mt-4">
          {/* Google login */}
          <Button
            className="bg-[#c15f3c] text-white hover:bg-[#c1603ce3] w-full mb-1"
            onClick={() => googleLogin()}
          >
            {mode === "signIn" ? "Sign In with Google" : "Sign Up with Google"}
          </Button>

          <Button
            className="bg-gray-800 text-white hover:bg-gray-900 w-full mb-1"
            onClick={githubLogin}
          >
            {mode === "signIn" ? "Sign In with GitHub" : "Sign Up with GitHub"}
          </Button>

          <p className="text-center text-xs mt-2">
            More connections coming soon
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default SignInDialog;