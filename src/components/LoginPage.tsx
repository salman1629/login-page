import React from "react";
import InputWithLabel from "./InputWithLabel";
import bg_1 from "../assets/bg_1.jpg";

function LoginPage() {
  function onLoginFormSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    console.log("onsubmit called~~~~~~~");
  }
  return (
    <div
      className="md:flex
        md:items-center
        md:gap-4"
    >
      <div className="flex-[1] md:flex-[0.5]">
        <img className=" object-contain" src={bg_1} />
      </div>
      <div className="flex-[0.5] md:flex md:justify-center">
        {/* <LoginPage/> */}
        <div className="flex flex-col gap-7 sm:w-[70%]  md:p-7  rounded">
          <h1 className="self-center text-5xl text-[#906100] mb-7 hidden md:block">
            Log in{" "}
          </h1>
          <form onSubmit={onLoginFormSubmit} className="gap-3 flex flex-col">
            <InputWithLabel labelName={"Email"} inputType={"email"} />
            <InputWithLabel labelName={"Password"} inputType={"password"} />
            <button
              className="bg-[#906100] text-white rounded-lg p-3 mt-7 md:mt-14 cursor-pointer"
              type="submit"
            >
              Log in
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
