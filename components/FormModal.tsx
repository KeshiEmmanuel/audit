"use client";
import { handleAddToWaitList } from "@/utils";
import { useState, useCallback, FormEvent } from "react";
import { FiArrowUpRight } from "react-icons/fi";
import { MdCancel } from "react-icons/md";

interface Props {
  onClose: (bool: boolean) => void;
}

const FormModal = ({ onClose }: Props) => {
  const [formState, setFormState] = useState({
    fullName: "",
    emailAddress: "",
    WebsiteURL: "",
    BusinessType: "",
  });

  const handleFieldChange = useCallback(
    (value: string, key: string) => {
      setFormState((prev) => {
        return { ...prev, [key]: value };
      });
    },
    [formState],
  );
  console.log(formState);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const recievedData = {
      emailAddress: formState.emailAddress,
      WebsiteURL: formState.WebsiteURL,
      businessType: formState.BusinessType,
      FullName: formState.fullName,
    };
    try {
      const data = await handleAddToWaitList(recievedData);
      console.log(await data.json());
    } catch (err) {
      console.log(err);
    }
  }

  return (
    <section className="font-sans shadow-lg backdrop-blur-xl bg-black/40 absolute  top-0 left-0 w-screen h-screen">
      <div className="bg-white rounded-xl z-[40] mt-10 mx-auto w-[500px] h-[90vh]">
        <div className="py-10 text-center">
          <h1 className="font-slab text-4xl font-bold">Join Waitlist</h1>
          <p className="px-6 text-sm text-gray-700">
            Get instant ADA audits before everyone else. Launching in 2 weeks.
          </p>
        </div>
        <form
          onSubmit={(e) => handleSubmit(e)}
          className="px-10 flex flex-col gap-8"
        >
          <div>
            <label className="block font-medium">Full name</label>
            <input
              className="mt-1 text-sm bg-gray-100 border-gray-300 w-full px-6 py-3 rounded-lg"
              onChange={(e) => handleFieldChange(e.target.value, "fullName")}
              placeholder="Enter your Full name"
            />
          </div>
          <div>
            <label className="block font-medium">Your Email Address</label>
            <input
              className="mt-1 text-sm bg-gray-100 border-gray-300 w-full px-6 py-3 rounded-lg"
              onChange={(e) =>
                handleFieldChange(e.target.value, "emailAddress")
              }
              placeholder="Enter your email Address"
            />
          </div>
          <div>
            <label className="block font-medium">Your Website URL</label>
            <input
              className="mt-1 text-sm bg-gray-100 border-gray-300 w-full px-6 py-3 rounded-lg"
              onChange={(e) => handleFieldChange(e.target.value, "WebsiteURL")}
              placeholder="Enter your website URL"
            />
          </div>
          <div>
            <label className="block font-medium">Your Business Type</label>
            <input
              className="mt-1 text-sm bg-gray-100 border-gray-300 w-full px-6 py-3 rounded-lg"
              onChange={(e) =>
                handleFieldChange(e.target.value, "BusinessType")
              }
              placeholder="Enter your business type"
            />
          </div>
          <button className="flex cursor-pointer justify-between button-component--dark px-8 py-4 rounded-full">
            Join waitlist
            <FiArrowUpRight className="w-6 h-6 rounded-full bg-white/20 backdrop-blur-2xl" />
          </button>
        </form>
        <div className="absolute top-8 right-10">
          <MdCancel
            onClick={() => onClose(false)}
            className="w-6 h-6 cursor-pointer text-white"
          />
        </div>
      </div>
    </section>
  );
};

export default FormModal;
