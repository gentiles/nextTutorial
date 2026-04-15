import React from "react";

const SignInPage = ({ params }: { params: { "sign-in": string[] } }) => {
  console.log(params);
  return <div>SignInPage : {params["sign-in"]}</div>;
};
export default SignInPage;
