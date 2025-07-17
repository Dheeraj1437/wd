import './Registration.css';
import {
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  createUserWithEmailAndPassword,
  getAuth,
} from "firebase/auth";
import { useState, FormEvent } from "react";
import { app, db } from './Firebase';
import { setDoc, doc, getDoc } from "firebase/firestore";

function Registration() {
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');

  const auth = getAuth(app);
  const provider = new GoogleAuthProvider();

  const HandleSignup = async (): Promise<void> => {
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      await setDoc(doc(db, "users", email), {
        email,
        approved: false,
      });

      console.log("Signup successful, user added to Firestore.");
      alert("Signup successful! Please wait for admin approval.");
    } catch (error: unknown) {
      if (error instanceof Error) {
        console.error("Signup Error:", error.message);
        alert("Signup failed: " + error.message);
      }
    }
  };

  const HandleLogin = async (e: FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();
    try {
      const userRef = doc(db, "users", email);
      const userSnap = await getDoc(userRef);

      if (!userSnap.exists()) {
        alert("No user record found in Firestore. Please sign up first.");
        return;
      }

      const isApproved = userSnap.data()?.approved;
      if (!isApproved) {
        alert("Your account has not been approved by admin yet.");
        return;
      }

      await signInWithEmailAndPassword(auth, email, password);
      alert("Login successful!");
    } catch (error: unknown) {
      if (error instanceof Error) {
        console.error("Login Error:", error.message);
        alert("Login failed: " + error.message);
      }
    }
  };

  const HandleGoogleLogin = async (): Promise<void> => {
    try {
      const result = await signInWithPopup(auth, provider);
      const userEmail = result.user?.email;

      if (!userEmail) {
        alert("Google login failed: No email found.");
        return;
      }

      const userRef = doc(db, "users", userEmail);
      const userSnap = await getDoc(userRef);

      if (!userSnap.exists()) {
        await setDoc(userRef, {
          email: userEmail,
          approved: false,
        });
        alert("Signed in with Google, but your account requires admin approval.");
        return;
      }

      if (!userSnap.data()?.approved) {
        alert("Your Google account has not been approved by admin yet.");
        return;
      }

      alert("Google login successful and approved!");
    } catch (error: unknown) {
      if (error instanceof Error) {
        console.error("Google Login Error:", error.message);
        alert("Google login failed: " + error.message);
      }
    }
  };

  return (
    <div className='registrationWrapper'>
      <div className='formContent'>
        <form className="log" onSubmit={HandleLogin}>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            required
          />
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            required
          />
          <button type="submit">Log in</button>
        </form>

        <div className='googleSignup'>
          <button onClick={HandleSignup}>Signup</button>
          <button onClick={HandleGoogleLogin}>Continue with Google</button>
        </div>
      </div>
    </div>
  );
}

export default Registration;
