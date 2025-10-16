import { useContext } from "react";
import {
  UserRegistrationData,
  useUserRegistration,
} from "../components/UserContext";
import { AuthContext } from "../components/AuthProvider";

const API = process.env.EXPO_PUBLIC_APP_URL + "/WaveChat";

export const createNewAccount = async (
  userRegistrationData: UserRegistrationData
) => {
  let formData = new FormData();
  formData.append("firstName", userRegistrationData.firstName);
  formData.append("lastName", userRegistrationData.lastName);
  formData.append("countryCode", userRegistrationData.countryCode);
  formData.append("contactNo", userRegistrationData.contactNo);
  formData.append("passKey", userRegistrationData.passKey);
  formData.append("profileImage", {
    uri: userRegistrationData.profileImage,
    name: "profile.png",
    type: "image/png",
  } as any);
  const response = await fetch(API + "/UserController", {
    method: "POST",
    body: formData,
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  if (response.ok) {
    const json = await response.json();
    if (json.status) {
      return json;
    } else {
      return json;
    }
  } else {
    return "OOPS! Account creation failed!";
  }
};

export const uploadProfileImage = async (userId: string, imageUri: string) => {
  const auth = useContext(AuthContext);
  let formData = new FormData();
  formData.append("userId", String(auth ? auth.userId : 0));
  formData.append("profileImage", {
    uri: imageUri,
    type: "image/png",
    name: "profile.png",
  } as any);

  const response = await fetch(API + "/ProfileController", {
    method: "POST",
    body: formData,
  });

  if (response.ok) {
    return await response.json();
  } else {
    console.warn("Profile image uploading failed!!");
  }
};

export const uploadNewStatus = async (
  userId: string,
  path: string,
  title: string
) => {
  try {
    let formData = new FormData();
    formData.append("userId", userId);
    formData.append("title", title);
    formData.append("statusImage", {
      uri: path,
      name: "status.png",
      type: "image/png",
    } as any);

    const response = await fetch(API + "/StatusController", {
      method: "POST",
      body: formData,
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    if (response.ok) {
      const json = await response.json();
      return json;
    } else {
      return "OOPS! Status update failed!";
    }
  } catch (error) {
    console.log(error);
  }
};

export const removeStatus = async (userId: string) => {
  const response = await fetch(API + "/StatusController?userId=" + userId);

  if (response.ok) {
    const json = await response.json();

    return json;

  } else {
    return "OOPS! Status update failed!";
  }
};
